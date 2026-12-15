#!/usr/bin/env bash
# clone-blog.sh — clona o blog (Quartz) no Termux para editar no Obsidian.
#
# - sparse/partial clone: baixa content/ e scripts/android/ (~7 MB), não o
#   Quartz inteiro;
# - .git fica fora da pasta compartilhada (o Android corrompe .git em
#   storage/shared), referenciado por um arquivo .git com gitdir:;
# - remote "origin" = GitHub; a chave é ~/.ssh/rodolfolabiapari_android.
#
# Uso: bash clone-blog.sh
set -euo pipefail

REPO_URL="${1:-git@github.com:rodolfolabiapari/rodolfolabiapari.github.io.git}"
SHARED="$HOME/storage/shared/git/blog"
GIT_DIR="$HOME/git-repos/blog/repo.git"
SSH_KEY="$HOME/.ssh/rodolfolabiapari_android"

echo "== pre-requisitos =="
command -v git >/dev/null || { echo "instale: pkg install git openssh"; exit 1; }
[ -f "$SSH_KEY" ] || { echo "chave nao encontrada: $SSH_KEY"; exit 1; }

mkdir -p "$(dirname "$SHARED")" "$(dirname "$GIT_DIR")"

if [ -e "$SHARED" ]; then
  echo "ja existe: $SHARED (apague ou renomeie antes)"
  exit 1
fi

echo "== clone (sparse/partial: content/ e scripts/android/) =="
git clone --depth 1 --filter=blob:none --sparse "$REPO_URL" "$SHARED"
cd "$SHARED"
git sparse-checkout set content scripts/android

echo "== movendo .git para fora da pasta compartilhada =="
mv "$SHARED/.git" "$GIT_DIR"
printf 'gitdir: %s\n' "$GIT_DIR" > "$SHARED/.git"
git config --global --add safe.directory "$SHARED"

echo "== teste =="
git status --short
git remote -v
echo
echo "Pronto. Abra $SHARED/content como vault no Obsidian."
echo "Os scripts do celular ficam em $SHARED/scripts/android/ (também no sparse)."
