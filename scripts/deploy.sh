#!/usr/bin/env bash
# Uploads the compiled site (output/) to the Domeneshop web host with rsync over SSH.
#
# Usage:   DEPLOY_USER=<ftp user> DEPLOY_PATH=<web root, relative to the home folder> scripts/deploy.sh [--dry-run | --delete-preview | --delete-now | --backup-tutorials DIR]
# Optional: DEPLOY_KEY_FILE (private key; otherwise your ssh agent / ~/.ssh is used), DEPLOY_OUTPUT (default: output).
# --dry-run lists what would be sent and changes nothing.
# --delete-preview is a dry run that lists only the files on the server that the build does not make (what rsync --delete
# would remove), except those matched by scripts/keep.txt. It changes nothing.
#
# --delete-now uploads and then removes what --delete-preview lists (rsync --delete-after, minus scripts/keep.txt), but never more than
# DEPLOY_MAX_DELETE items (default 110): rsync stops deleting when the limit is reached.
#
# --backup-tutorials DIR copies the server's tutorials/ folder down into DIR (read-only on the server: nothing is changed or removed there).
#
# A normal upload never deletes anything on the server (no --delete): files that the build no longer makes stay until removed by hand.
# The server's host key is pinned in scripts/known_hosts (ED25519 fingerprint SHA256:1YSqqaqO6iMD9yTbZu3OtMinE9Zw4wZ8siApfBYlOnM,
# the one Domeneshop publishes at https://domene.shop/faq?section=23&id=64).
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
host="login.domeneshop.no"
output="${DEPLOY_OUTPUT:-$here/../output}"
dry=()
preview=0
backup=""
while [ $# -gt 0 ]; do
  arg="$1"; shift
  case "$arg" in
    --backup-tutorials) backup="${1:-}"; [ -n "$backup" ] || { echo "--backup-tutorials needs a folder" >&2; exit 2; }; shift ;;
    --dry-run) dry=(--dry-run) ;;
    --delete-now) dry=(--delete-after --max-delete="${DEPLOY_MAX_DELETE:-110}" --exclude-from="$here/keep.txt") ;;
    --delete-preview) dry=(--dry-run --delete --exclude-from="$here/keep.txt"); preview=1 ;;
    *) echo "unknown argument: $arg" >&2; exit 2 ;;
  esac
done

: "${DEPLOY_USER:?DEPLOY_USER is not set}"
if [ -z "${DEPLOY_PATH:-}" ]; then echo "DEPLOY_PATH is not set" >&2; exit 2; fi
case "$DEPLOY_PATH" in
  "/"|"."|".."|"~"|"~/"|"./"|"/."|"") echo "refusing DEPLOY_PATH=$DEPLOY_PATH (it must name the web root folder)" >&2; exit 2 ;;
esac
if [ -z "$backup" ] && [ ! -f "$output/index.html" ]; then echo "$output has no index.html: compile the site first" >&2; exit 2; fi

ssh_cmd="ssh -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$here/known_hosts -o BatchMode=yes"
if [ -n "${DEPLOY_KEY_FILE:-}" ]; then ssh_cmd="$ssh_cmd -i $DEPLOY_KEY_FILE -o IdentitiesOnly=yes"; fi

if [ -n "$backup" ]; then
  mkdir -p "$backup"
  rsync -rltz --itemize-changes -e "$ssh_cmd" "$DEPLOY_USER@$host:$DEPLOY_PATH/tutorials/" "$backup/"
elif [ "$preview" = 1 ]; then
  list="$(mktemp)"
  rsync -rltz --chmod=D755,F644 --itemize-changes "${dry[@]}" -e "$ssh_cmd" "$output"/ "$DEPLOY_USER@$host:$DEPLOY_PATH/" > "$list"
  grep '^\*deleting' "$list" | sed 's/^\*deleting *//' | sort || true
  echo "$(grep -c '^\*deleting' "$list" || true) file(s) or folder(s) on the server are not part of the build."
  rm -f "$list"
else
  rsync -rltz --chmod=D755,F644 --itemize-changes ${dry[@]+"${dry[@]}"} -e "$ssh_cmd" "$output"/ "$DEPLOY_USER@$host:$DEPLOY_PATH/"
fi
