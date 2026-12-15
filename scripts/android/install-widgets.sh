#!/usr/bin/env bash
# install-widgets.sh — cria o wrapper do Termux:Widget em ~/.shortcuts/tasks/.
#
# A fonte da verdade fica em scripts/android/ (versionada no repo do blog).
# O wrapper em ~/.shortcuts/tasks/ só chama o script daqui. Para atualizar,
# edite o script no repo e faça pull no telefone; o wrapper não muda.
set -euo pipefail

TASKS="$HOME/.shortcuts/tasks"
SRC="$(cd "$(dirname "$0")" && pwd)"

if [ ! -f "$SRC/blog.sh" ]; then
  echo "ERRO: blog.sh nao encontrado em $SRC"
  exit 1
fi

mkdir -p "$TASKS"
cat > "$TASKS/blog.sh" <<'EOF'
#!/data/data/com.termux/files/usr/bin/bash
exec bash "$HOME/storage/shared/git/blog/scripts/android/blog.sh"
EOF
chmod 700 "$TASKS/blog.sh"

echo "Wrapper criado: $TASKS/blog.sh"
echo "Adicione o widget do Termux:Widget (background) e recarregue."
