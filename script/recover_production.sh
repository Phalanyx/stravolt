#!/usr/bin/env bash
# Run on the production host. Adds swap if needed, stops stale asset builds,
# rebuilds the React packs, restarts the service, and verifies the landing page.
set -u

cd /home/ubuntu/stravolt || exit 1

echo "== commit =="
git log --oneline -1

echo "== swap =="
if ! sudo -n swapon --show 2>/dev/null | grep -q "/swapfile"; then
  sudo -n fallocate -l 2G /swapfile 2>/dev/null || sudo -n dd if=/dev/zero of=/swapfile bs=1M count=2048
  sudo -n chmod 600 /swapfile
  sudo -n mkswap /swapfile >/dev/null
  sudo -n swapon /swapfile
  if ! grep -q "^/swapfile" /etc/fstab 2>/dev/null; then
    echo "/swapfile none swap sw 0 0" | sudo -n tee -a /etc/fstab >/dev/null
  fi
  echo "swap added"
else
  echo "swap already present"
fi
free -m

echo "== stop stale builds =="
pkill -u ubuntu -f "npm ci" >/dev/null 2>&1 || true
pkill -u ubuntu -f "npm-cli.js ci" >/dev/null 2>&1 || true
pkill -u ubuntu -f "rspack" >/dev/null 2>&1 || true
sleep 2

echo "== npm ci =="
timeout 240s npm ci 2>&1 | tail -10 || echo "npm ci failed or timed out"

echo "== precompile =="
set -a
. ./.env
set +a
timeout 300s env RAILS_ENV=production bundle exec rails assets:precompile 2>&1 | tail -30

echo "== restart =="
sudo -n systemctl kill -s SIGKILL stravolt >/dev/null 2>&1 || true
sleep 2
sudo -n systemctl reset-failed stravolt >/dev/null 2>&1 || true
sudo -n systemctl start --no-block stravolt
sleep 10

echo "== health =="
curl -sS --max-time 10 -o /dev/null -w "%{http_code}\n" http://127.0.0.1:3000/up 2>&1 || true
echo "== landing =="
curl -sS --max-time 15 -o /tmp/landing.html -w "%{http_code}\n" http://127.0.0.1:3000/ 2>&1 || true
grep -q "Your Tesla, live." /tmp/landing.html && echo "landing ok" || echo "landing missing"
echo "== packs =="
ls public/packs/js/generated/LandingPage* ssr-generated/server-bundle.js 2>&1 | head -5 || true
