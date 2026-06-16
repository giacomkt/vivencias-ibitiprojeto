#!/bin/bash
# build.sh — gera o bundle para preview local e para deploy
# Uso: bash build.sh

set -e
SRC="$(dirname "$0")/src/js"
OUT="$(dirname "$0")"
V=$(date +%s)

bundle_file() {
  sed -e '/^import /d' -e 's/^export //' "$SRC/$1"
  echo ""
}

{
  echo "// Ibiti Catálogo — bundle v$V"
  bundle_file "i18n.js"
  bundle_file "data.js"
  bundle_file "card.js"
  bundle_file "modal.js"
  bundle_file "curadoria.js"
  bundle_file "grade.js"
  bundle_file "main.js"
} > "$OUT/bundle.js"

# Gera index.html com a versão correta do bundle
# Opção C (Default/Carrossel)
sed -e "s|bundle\.js?v=[A-Za-z0-9]*|bundle.js?v=${V}|" \
    -e "s|\.css\"|.css?v=${V}\"|g" \
    -e "s|hotel\.css?v=${V}|hotel-c.css?v=${V}|" \
  "$OUT/index.html" > "$OUT/dist_c.html"

# Opção B (Grid 2x3)
sed -e "s|bundle\.js?v=[A-Za-z0-9]*|bundle.js?v=${V}|" \
    -e "s|\.css\"|.css?v=${V}\"|g" \
    -e "s|hotel\.css?v=${V}|hotel-b.css?v=${V}|" \
  "$OUT/index.html" > "$OUT/dist_b.html"

# Opção A (Cards Verticais)
sed -e "s|bundle\.js?v=[A-Za-z0-9]*|bundle.js?v=${V}|" \
    -e "s|\.css\"|.css?v=${V}\"|g" \
    -e "s|hotel\.css?v=${V}|hotel-a.css?v=${V}|" \
  "$OUT/index.html" > "$OUT/dist_a.html"

# Opção D (Original sem imagens)
sed -e "s|bundle\.js?v=[A-Za-z0-9]*|bundle.js?v=${V}|" \
    -e "s|\.css\"|.css?v=${V}\"|g" \
    -e "s|hotel\.css?v=${V}|hotel-d.css?v=${V}|" \
  "$OUT/index.html" > "$OUT/dist_d.html"

# Mantém um dist_index.html apontando para C como default
cp "$OUT/dist_c.html" "$OUT/dist_index.html"

# ── Deploy: gera pasta dist/ para Cloudflare Pages ──
DIST="$OUT/dist"
rm -rf "$DIST"
mkdir -p "$DIST"

# HTML principal como index.html
cp "$OUT/dist_c.html" "$DIST/index.html"

# Bundle JS
cp "$OUT/bundle.js" "$DIST/bundle.js"

# CSS
mkdir -p "$DIST/src/styles"
cp "$OUT/src/styles/"*.css "$DIST/src/styles/"

# Assets estáticos (de public/) — copia só o que existir
copy_if_exists() { [ -d "$1" ] && cp -r "$1" "$2" || mkdir -p "$2"; }
copy_if_exists "$OUT/public/fonts"  "$DIST/fonts"
copy_if_exists "$OUT/public/logos"  "$DIST/logos"
copy_if_exists "$OUT/public/images" "$DIST/images"
copy_if_exists "$OUT/public/videos" "$DIST/videos"

# Dados das experiências
mkdir -p "$DIST/data"
cp "$OUT/data/experiencias.json" "$DIST/data/experiencias.json"

echo "✅ Bundle gerado: bundle.js (v$V)"
echo "✅ Deploy em:     dist/"
echo "   Para preview local: http://localhost:8181/dist_index.html"
