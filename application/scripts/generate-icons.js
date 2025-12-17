const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const inputLogo = path.join(__dirname, '../public/logos/logo_motorland.png');
const outputDir = path.join(__dirname, '../public/icons');

// Create icons directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function generateIcons() {
  console.log('🎨 Generando iconos PWA...\n');

  for (const size of sizes) {
    const outputPath = path.join(outputDir, `icon-${size}x${size}.png`);
    
    await sharp(inputLogo)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 31, g: 41, b: 55, alpha: 1 } // #1F2937 - Motorland dark background
      })
      .png()
      .toFile(outputPath);
    
    console.log(`✓ Generado: icon-${size}x${size}.png`);
  }

  // Generate maskable icon (with padding for safe area)
  const maskableSize = 512;
  const padding = Math.floor(maskableSize * 0.1); // 10% padding
  const logoSize = maskableSize - (padding * 2);

  await sharp(inputLogo)
    .resize(logoSize, logoSize, {
      fit: 'contain',
      background: { r: 31, g: 41, b: 55, alpha: 1 }
    })
    .extend({
      top: padding,
      bottom: padding,
      left: padding,
      right: padding,
      background: { r: 31, g: 41, b: 55, alpha: 1 }
    })
    .png()
    .toFile(path.join(outputDir, 'maskable-icon-512x512.png'));

  console.log('✓ Generado: maskable-icon-512x512.png');

  // Generate favicon
  await sharp(inputLogo)
    .resize(32, 32, {
      fit: 'contain',
      background: { r: 31, g: 41, b: 55, alpha: 1 }
    })
    .png()
    .toFile(path.join(__dirname, '../public/favicon.ico'));

  console.log('✓ Generado: favicon.ico');

  console.log('\n✅ Todos los iconos PWA han sido generados exitosamente!');
}

generateIcons().catch(console.error);

