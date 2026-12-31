#!/bin/sh
# Correr después de cambiar algo en doce/: actualiza la versión para que los teléfonos bajen lo nuevo
cd "$(dirname "$0")" && h=$(cat index.html *.webmanifest *.css *.png letras/* $(ls *.js | grep -v '^sw.js$') | sha256sum | cut -c1-10) && sed -i "s/^const V='doce-[^']*'/const V='doce-$h'/" sw.js && echo "doce-$h"
