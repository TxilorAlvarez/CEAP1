# PWA Icons Generation

Para generar los iconos de la PWA, puedes usar:

## Opción 1: PWA Asset Generator (Recomendado)
```bash
npx @vite-pwa/assets-generator --preset minimal public/logos/logo_motorland.png
```

## Opción 2: Online
Usa https://www.pwabuilder.com/imageGenerator para subir tu logo y generar todos los tamaños.

## Opción 3: Manual con ImageMagick
```bash
# Instala ImageMagick primero
convert logo_motorland.png -resize 72x72 icon-72x72.png
convert logo_motorland.png -resize 96x96 icon-96x96.png
convert logo_motorland.png -resize 128x128 icon-128x128.png
convert logo_motorland.png -resize 144x144 icon-144x144.png
convert logo_motorland.png -resize 152x152 icon-152x152.png
convert logo_motorland.png -resize 192x192 icon-192x192.png
convert logo_motorland.png -resize 384x384 icon-384x384.png
convert logo_motorland.png -resize 512x512 icon-512x512.png
```

Los iconos deben estar en: `public/icons/`

