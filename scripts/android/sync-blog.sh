#!/usr/bin/env bash
set -uo pipefail

# ======================================================================
# sync-blog.sh — sincroniza o vault do blog (content/) no Termux via git.
#
# Uso: ./sync-blog.sh
#
# O vault do blog no celular é content/ do repo Quartz, clonado com
# sparse-checkout (ver clone-blog.sh). O remote "origin" é o GitHub; o
# push vai para v5 (deploy automático). O frontmatter "draft" controla o
# que vai ao ar: draft: true fica no repo, mas fora do site.
#
# O .git fica fora da pasta compartilhada. Conflito: .md/.yaml/.yml
# mantêm a versão do celular; os outros, a do servidor. O estado original
# vai para backup/android/conflito-<data>.
# ======================================================================

REPO_DIR="$HOME/storage/shared/git/blog"
BRANCH="v5"
REMOTE_NAME="origin"
SSH_KEY="$HOME/.ssh/rodolfolabiapari_android"

echo ""
echo "== ssh-agent =="
if [ -d "$HOME/.ssh" ]; then
  cd "$HOME/.ssh"
  if [ -z "${SSH_AUTH_SOCK:-}" ]; then
    eval "$(ssh-agent)" > /dev/null
  fi
  ssh-add -l 2>/dev/null | grep -q "$SSH_KEY" || ssh-add "$SSH_KEY" 2>/dev/null || true
fi

cd "$REPO_DIR" || { echo "ERRO: repositório não encontrado em $REPO_DIR"; exit 1; }

TIMESTAMP="$(date +'%Y-%m-%d-%H%M%S')"
BACKUP_BRANCH="backup/android/pre-sync-${TIMESTAMP}"
git branch "$BACKUP_BRANCH" 2>/dev/null || true
echo "Backup HEAD criado: $BACKUP_BRANCH"

echo ""
echo "== stash =="
STASH_ID=$(git stash list 2>/dev/null | grep "sync-android" | head -1 | cut -d: -f1 || true)
if [ -n "$STASH_ID" ]; then
  echo "Stash pendente encontrado: $STASH_ID — reaproveitando"
else
  if ! git diff --quiet || ! git diff --cached --quiet; then
    STASH_MSG="sync-android-${TIMESTAMP}"
    git stash push -m "$STASH_MSG" -- content
    STASH_ID=$(git stash list 2>/dev/null | grep "$STASH_MSG" | head -1 | cut -d: -f1 || true)
    echo "Alterações guardadas em: $STASH_ID"
  else
    echo "Nenhuma alteração local pendente."
    STASH_ID=""
  fi
fi

echo ""
echo "== fetch ($REMOTE_NAME/$BRANCH) =="
if ! git fetch "$REMOTE_NAME" "$BRANCH"; then
  echo "ERRO: falha ao buscar do remoto."
  exit 1
fi

echo ""
echo "== reset para $REMOTE_NAME/$BRANCH =="
git reset --hard "$REMOTE_NAME/$BRANCH" || { echo "ERRO: reset falhou"; exit 1; }

if [ -n "$STASH_ID" ]; then
  echo ""
  echo "== restaurando stash $STASH_ID =="
  if git stash pop "$STASH_ID"; then
    echo "Alterações restauradas sem conflitos."
  else
    echo ""
    echo "!! CONFLITO — aplicando resolução automática =="

    CONFLICT_BRANCH="backup/android/conflito-${TIMESTAMP}"
    STASH_COMMIT=$(git rev-parse "$STASH_ID" 2>/dev/null || true)
    if [ -n "$STASH_COMMIT" ]; then
      git branch "$CONFLICT_BRANCH" "$STASH_COMMIT" 2>/dev/null || true
      echo "Backup criado: $CONFLICT_BRANCH"
      git push "$REMOTE_NAME" "$CONFLICT_BRANCH" 2>/dev/null || echo "  (aviso: falha ao pushar o backup)"
    fi

    RESOLVED=0
    CONFLICTED_FILES=$(git diff --name-only --diff-filter=U 2>/dev/null || true)
    if [ -n "$CONFLICTED_FILES" ]; then
      for file in $CONFLICTED_FILES; do
        case "$file" in
          *.md|*.yaml|*.yml)
            git checkout --theirs -- "$file" 2>/dev/null && RESOLVED=$((RESOLVED + 1));;
          *)
            git checkout --ours -- "$file" 2>/dev/null && RESOLVED=$((RESOLVED + 1));;
        esac
        git add "$file"
      done
      echo "  $RESOLVED arquivo(s) resolvido(s)."
    fi

    git stash drop "$STASH_ID" 2>/dev/null || true
    echo "  Stash descartado. Backup: $CONFLICT_BRANCH"
  fi
fi

# Config local do Obsidian do celular não versiona.
if [ -d "content/.obsidian" ]; then
  git checkout -- content/.obsidian 2>/dev/null || true
fi

echo ""
echo "== stage e commit =="
git add -A -- content ':!content/.obsidian'
if ! git diff --cached --quiet; then
  echo "Alterações a commitar:"
  git status --short
  git commit -m "sync(android): ${TIMESTAMP}"
else
  echo "Nenhuma alteração nova para commit."
fi

echo ""
echo "== push ($REMOTE_NAME/$BRANCH) =="
git push "$REMOTE_NAME" "$BRANCH"

echo ""
echo "== imagens (deploy bloqueia PNG/JPEG >= 200 KB ou mais largo que 1600 px) =="
if [ -d content/anexos ]; then
  FOUND=0
  while IFS= read -r -d '' img; do
    FOUND=1
    echo "  AVISO: $img"
  done < <(find content/anexos -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) -size +200k -print0 2>/dev/null)
  if command -v python3 >/dev/null && python3 -c 'import PIL' 2>/dev/null; then
    python3 - content/anexos <<'PY' || true
import sys
from pathlib import Path
from PIL import Image
d = Path(sys.argv[1])
for f in sorted(d.iterdir()):
    if f.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue
    try:
        with Image.open(f) as im:
            if im.width > 1600:
                print(f"  AVISO (largura {im.width}px): {f}")
    except Exception:
        pass
PY
  fi
  if [ "$FOUND" -eq 1 ]; then
    echo "  Rode 'npm run images' no desktop, ou o deploy falha."
  else
    echo "  ok"
  fi
else
  echo "  sem content/anexos"
fi

echo ""
echo "=== sincronização concluída ==="
