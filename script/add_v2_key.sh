#!/usr/bin/env bash
# Run on the production host. Adds the local v2 public key to ubuntu's
# authorized_keys and prints the host's public address.
set -u

: "${PUBLIC_KEY:?PUBLIC_KEY is required}"

mkdir -p "$HOME/.ssh"
chmod 700 "$HOME/.ssh"
touch "$HOME/.ssh/authorized_keys"
chmod 600 "$HOME/.ssh/authorized_keys"

if grep -qF "$PUBLIC_KEY" "$HOME/.ssh/authorized_keys"; then
  echo "v2 key already present"
else
  printf '%s\n' "$PUBLIC_KEY" >> "$HOME/.ssh/authorized_keys"
  echo "v2 key added"
fi

echo "== public address =="
curl -sS --max-time 5 https://ifconfig.me 2>/dev/null || true
echo
hostname -I 2>/dev/null || true
