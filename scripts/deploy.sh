#!/usr/bin/env bash
# Uploads the compiled site (output/) to the Domeneshop web host with rsync over SSH.
#
# Usage:   DEPLOY_USER=<ftp user> DEPLOY_PATH=<web root, relative to the home folder> scripts/deploy.sh [--dry-run]
# Optional: DEPLOY_KEY_FILE (private key; otherwise your ssh agent / ~/.ssh is used), DEPLOY_OUTPUT (default: output).
# --dry-run lists what would be sent and changes nothing.
#
# It never deletes anything on the server (no --delete): files that the build no longer makes stay until removed by hand.
# The server's host key is pinned in scripts/known_hosts (ED25519 fingerprint SHA256:1YSqqaqO6iMD9yTbZu3OtMinE9Zw4wZ8siApfBYlOnM,
# the one Domeneshop publishes at https://domene.shop/faq?section=23&id=64).
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
host="login.domeneshop.no"
output="${DEPLOY_OUTPUT:-$here/../output}"
dry=()
for arg in "$@"; do
  case "$arg" in
    --dry-run) dry=(--dry-run) ;;
    *) echo "unknown argument: $arg" >&2; exit 2 ;;
  esac
done

: "${DEPLOY_USER:?DEPLOY_USER is not set}"
if [ -z "${DEPLOY_PATH:-}" ]; then echo "DEPLOY_PATH is not set" >&2; exit 2; fi
case "$DEPLOY_PATH" in
  "/"|"."|".."|"~"|"~/"|"./"|"/."|"") echo "refusing DEPLOY_PATH=$DEPLOY_PATH (it must name the web root folder)" >&2; exit 2 ;;
esac
if [ ! -f "$output/index.html" ]; then echo "$output has no index.html: compile the site first" >&2; exit 2; fi

ssh_cmd="ssh -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$here/known_hosts -o BatchMode=yes"
if [ -n "${DEPLOY_KEY_FILE:-}" ]; then ssh_cmd="$ssh_cmd -i $DEPLOY_KEY_FILE -o IdentitiesOnly=yes"; fi

rsync -rltz --chmod=D755,F644 --itemize-changes ${dry[@]+"${dry[@]}"} -e "$ssh_cmd" "$output"/ "$DEPLOY_USER@$host:$DEPLOY_PATH/"
