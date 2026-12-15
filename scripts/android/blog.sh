#!/usr/bin/env bash
# blog.sh — wrapper do widget Termux para sync do blog.
#
# Copie para ~/.shortcuts/tasks/ e use o widget do Termux:Widget.
# O script fica em scripts/android/ do repo do blog (o vault é content/).
bash "$(cd "$(dirname "$0")" && pwd)/sync-blog.sh"
