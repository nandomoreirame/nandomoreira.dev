#!/usr/bin/env bash
# Deploy the site to the homelab staging environment:
# https://site.home.nandomoreira.me (and the sales landing at
# https://contrate.home.nandomoreira.me, same container).
#
# Staging is a `--mode staging` build, so drafts are visible for review; the
# production deploy (push to main, App Hosting) is untouched by this script.
#
# What it does, every step idempotent:
#   1. rsync the working tree (uncommitted drafts included) to the homelab;
#   2. build the image and (re)start the container with docker compose;
#   3. check that Caddy routes both names to it. Every homelab site lives in one
#      shared *.home.nandomoreira.me block (wildcard TLS), so the script never
#      edits that file: a missing @matcher stops the deploy with what to add;
#   4. prove it over HTTPS, from the homelab and from this machine. DNS needs no
#      step: the Pi-hole wildcard resolves every *.home.nandomoreira.me name.
#
# Usage:  bash scripts/deploy-staging.sh
# Env:    STAGING_HOST (ssh host, default homelab)
#         STAGING_DIR  (remote dir under ~, default nandomoreira-dev-staging)
#         STAGING_PORT (loopback port, default 4321)
#
# The evidence is the last line, STAGING DEPLOY PASSED, never the exit code.

set -eo pipefail

HOST="${STAGING_HOST:-homelab}"
DIR="${STAGING_DIR:-nandomoreira-dev-staging}"
PORT="${STAGING_PORT:-4321}"
DOMAIN="site.home.nandomoreira.me"
# The sales landing, served by the same container through the host rewrite.
SALES_DOMAIN="contrate.home.nandomoreira.me"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

SSH_OPTS=(-o ConnectTimeout=10 -o ServerAliveInterval=15 -o ServerAliveCountMax=8 -o RequestTTY=no)

echo "==> syncing $ROOT to $HOST:~/$DIR"
rsync -az --delete \
  --exclude '.env*' \
  --exclude 'node_modules' \
  --exclude 'dist' \
  --exclude '.astro' \
  --exclude '.git' \
  --exclude '.firebase' \
  -e "ssh ${SSH_OPTS[*]}" \
  "$ROOT/" "$HOST:$DIR/"

echo "==> building and starting the container, checking Caddy"
ssh "${SSH_OPTS[@]}" "$HOST" bash -s -- "$DIR" "$PORT" "$DOMAIN" "$SALES_DOMAIN" <<'REMOTE'
set -eo pipefail
DIR="$1"; PORT="$2"; DOMAIN="$3"; SALES_DOMAIN="$4"
cd "$HOME/$DIR"

STAGING_PORT="$PORT" docker compose -f deploy/staging/compose.yml up -d --build --remove-orphans
docker image prune -f >/dev/null

# Caddy: both names need an @matcher in the shared wildcard block. Check, never
# write: a broken edit there would take every homelab site down on reload.
CADDYFILE="$HOME/caddy/Caddyfile"
for D in "$DOMAIN" "$SALES_DOMAIN"; do
  if ! grep -qE "^\s*@[a-z-]+ host $D$" "$CADDYFILE"; then
    echo "FAIL: $CADDYFILE has no matcher for $D. Add, inside *.home.nandomoreira.me:"
    printf '\t@<name> host %s\n\thandle @<name> {\n\t\timport noindex\n\t\treverse_proxy localhost:%s\n\t}\n' "$D" "$PORT"
    exit 1
  fi
done

for i in $(seq 1 30); do
  CODE="$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PORT/" || true)"
  [ "$CODE" = "200" ] && break
  sleep 1
done
[ "$CODE" = "200" ] || { echo "FAIL: the container did not answer 200 on :$PORT"; docker logs --tail 30 nandomoreira-dev-staging; exit 1; }
echo "container: 200 on localhost:$PORT"
REMOTE

echo "==> checking https://$DOMAIN from this machine"
# The container may still be warming up behind Caddy; retry for up to a
# minute before calling it a failure.
for i in $(seq 1 12); do
  CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "https://$DOMAIN/" || true)"
  [ "$CODE" = "200" ] && break
  sleep 5
done
if [ "$CODE" != "200" ]; then
  echo "FAIL: https://$DOMAIN/ answered '$CODE' (this machine must use the Pi-hole, over Tailscale)"
  exit 1
fi
ROBOTS="$(curl -s -o /dev/null -D - --max-time 15 "https://$DOMAIN/" | grep -i '^x-robots-tag' || true)"
[ -n "$ROBOTS" ] || { echo "FAIL: https://$DOMAIN/ is missing the X-Robots-Tag header"; exit 1; }

echo "==> checking https://$SALES_DOMAIN from this machine"
for i in $(seq 1 12); do
  SALES_HTML="$(curl -s --max-time 15 "https://$SALES_DOMAIN/" || true)"
  printf '%s' "$SALES_HTML" | grep -q 'id="hero-title"' && break
  sleep 5
done
printf '%s' "$SALES_HTML" | grep -q 'id="hero-title"' || { echo "FAIL: https://$SALES_DOMAIN/ did not serve the sales landing"; exit 1; }

echo "STAGING DEPLOY PASSED: https://$DOMAIN and https://$SALES_DOMAIN"
