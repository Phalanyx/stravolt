#!/usr/bin/env bash
#
# Copy production certs and secrets from the app server into GitHub Actions
# secrets. Values are streamed over SSH and into `gh` on stdin. They are never
# printed, never written into the repository, and never passed as command line
# arguments.
#
# Usage:
#   GH_TOKEN=... SSH_HOST=... SSH_KEY_PATH=... script/backup_secrets.sh --dry-run
#   GH_TOKEN=... SSH_HOST=... SSH_KEY_PATH=... script/backup_secrets.sh
#   GH_TOKEN=... SSH_HOST=... SSH_KEY_PATH=... script/backup_secrets.sh --env production
#
# GH_TOKEN needs permission to write repository or environment secrets.
# A repository Actions token cannot do this; use a fine grained PAT with
# "Secrets: write" or a classic PAT with the repo scope.

set -euo pipefail
umask 077

REPO="${GH_REPO:-${GITHUB_REPOSITORY:-Phalanyx/stravolt}}"
REMOTE_APP="${REMOTE_APP:-/home/ubuntu/stravolt}"
SSH_USER="${SSH_USER:-ubuntu}"
ENVIRONMENT=""
DRY_RUN=0
ALLOW_MISSING=0
MISSING=0

usage() {
  sed -n '2,20p' "$0" | sed 's/^# \{0,1\}//'
}

while [ $# -gt 0 ]; do
  case "$1" in
    --env)
      ENVIRONMENT="${2:-}"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    --allow-missing)
      ALLOW_MISSING=1
      shift
      ;;
    --help|-h)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

: "${SSH_HOST:?SSH_HOST is required}"
: "${SSH_KEY_PATH:?SSH_KEY_PATH is required}"

if ! command -v gh >/dev/null 2>&1; then
  echo "ERROR: gh is not installed." >&2
  exit 1
fi

if [ "$DRY_RUN" -ne 1 ] && [ -z "${GH_TOKEN:-}" ]; then
  echo "ERROR: GH_TOKEN is not set." >&2
  echo "Add a repository secret named GH_SECRETS_TOKEN with permission to write secrets." >&2
  exit 1
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

SSH=(ssh -i "$SSH_KEY_PATH"
  -o StrictHostKeyChecking=no
  -o UserKnownHostsFile=/dev/null
  -o LogLevel=ERROR
  -o ConnectTimeout=10
  -o BatchMode=yes
  "$SSH_USER@$SSH_HOST")

GH_SECRET_ARGS=(secret set --repo "$REPO")
if [ -n "$ENVIRONMENT" ]; then
  GH_SECRET_ARGS+=(--env "$ENVIRONMENT")
fi

missing() {
  echo "MISSING: $1 ($2)" >&2
  MISSING=1
}

set_secret_from_file() {
  local name="$1"
  local path="$2"

  if ! "${SSH[@]}" "test -f '$path'"; then
    missing "$name" "$path"
    return 0
  fi

  if [ "$DRY_RUN" -eq 1 ]; then
    echo "dry-run: $name <- $path"
    return 0
  fi

  "${SSH[@]}" "cat '$path'" > "$TMP_DIR/value"
  gh "${GH_SECRET_ARGS[@]}" "$name" < "$TMP_DIR/value"
  echo "set $name"
}

set_secret_from_base64() {
  local name="$1"
  local path="$2"

  if ! "${SSH[@]}" "test -f '$path'"; then
    missing "$name" "$path"
    return 0
  fi

  if [ "$DRY_RUN" -eq 1 ]; then
    echo "dry-run: $name <- base64($path)"
    return 0
  fi

  "${SSH[@]}" "base64 -w0 '$path'" > "$TMP_DIR/value"
  gh "${GH_SECRET_ARGS[@]}" "$name" < "$TMP_DIR/value"
  echo "set $name"
}

set_secret_from_tar() {
  local name="$1"
  local base="$2"
  local dir="$3"

  if ! "${SSH[@]}" "test -d '$base/$dir'"; then
    missing "$name" "$base/$dir"
    return 0
  fi

  if [ "$DRY_RUN" -eq 1 ]; then
    echo "dry-run: $name <- base64(tar $base/$dir)"
    return 0
  fi

  "${SSH[@]}" "tar -C '$base' -czf - '$dir' | base64 -w0" > "$TMP_DIR/value"
  gh "${GH_SECRET_ARGS[@]}" "$name" < "$TMP_DIR/value"
  echo "set $name"
}

set_secret_from_env() {
  local name="$1"
  local value="$2"

  if [ -z "$value" ]; then
    return 0
  fi

  if [ "$DRY_RUN" -eq 1 ]; then
    echo "dry-run: $name <- $REMOTE_APP/.env"
    return 0
  fi

  printf '%s' "$value" > "$TMP_DIR/value"
  gh "${GH_SECRET_ARGS[@]}" "$name" < "$TMP_DIR/value"
  echo "set $name"
}

echo "Backing up production secrets from $SSH_USER@$SSH_HOST:$REMOTE_APP"
echo "Target: $REPO${ENVIRONMENT:+ environment $ENVIRONMENT}"

set_secret_from_file RAILS_MASTER_KEY "$REMOTE_APP/config/master.key"
set_secret_from_base64 RAILS_CREDENTIALS_B64 "$REMOTE_APP/config/credentials.yml.enc"
set_secret_from_file TESLA_PUBLIC_KEY "$REMOTE_APP/public-key.pem"
set_secret_from_file FLEET_TELEMETRY_CONFIG "/home/ubuntu/config.json"
set_secret_from_file FLEET_TELEMETRY_TLS_CERT "/home/ubuntu/certs/tls-cert.pem"
set_secret_from_file FLEET_TELEMETRY_TLS_KEY "/home/ubuntu/certs/tls-key.pem"
set_secret_from_file TESLA_PROXY_TLS_CERT "$REMOTE_APP/vehicle-command/config/tls-cert.pem"
set_secret_from_file TESLA_PROXY_TLS_KEY "$REMOTE_APP/vehicle-command/config/tls-key.pem"
set_secret_from_file TESLA_PROXY_FLEET_KEY "$REMOTE_APP/vehicle-command/config/fleet-key.pem"

# Complete archives, useful when the individual filenames differ.
set_secret_from_tar FLEET_CERTS_TAR_B64 "/home/ubuntu" "certs"
set_secret_from_tar TESLA_PROXY_CONFIG_TAR_B64 "$REMOTE_APP" "vehicle-command/config"

if ! "${SSH[@]}" "test -f '$REMOTE_APP/.env'"; then
  missing "ENV_FILE" "$REMOTE_APP/.env"
else
  "${SSH[@]}" "cat '$REMOTE_APP/.env'" > "$TMP_DIR/env"

  while IFS= read -r line; do
    case "$line" in
      ""|\#*) continue ;;
    esac

    key="${line%%=*}"
    value="${line#*=}"

    key="${key//[[:space:]]/}"
    [[ "$key" =~ ^[A-Z_][A-Z0-9_]*$ ]] || continue

    value="${value%$'\r'}"
    value="${value#\"}"; value="${value%\"}"
    value="${value#\'}"; value="${value%\'}"

    set_secret_from_env "$key" "$value"
  done < "$TMP_DIR/env"
fi

if [ "$MISSING" -eq 1 ] && [ "$ALLOW_MISSING" -ne 1 ]; then
  echo "Some expected files were missing. Adjust REMOTE_APP or pass --allow-missing." >&2
  exit 1
fi

echo "Done."
