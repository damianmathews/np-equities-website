const sharp = require('sharp');
const path = require('path');

// Create SVG matching the user's design - black text on white background
const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FFFFFF"/>
  <text x="600" y="280" font-family="Arial, Helvetica, sans-serif" font-size="160" font-weight="700" fill="#000000" text-anchor="middle" dominant-baseline="middle" letter-spacing="-2">NP</text>
  <text x="600" y="420" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="400" fill="#000000" text-anchor="middle" dominant-baseline="middle" letter-spacing="12">EQUITIES</text>
</svg>
`;

const outputPath = path.join(__dirname, '../public/og-image.png');

sharp(Buffer.from(svg))
  .png()
  .toFile(outputPath)
  .then(() => {
    console.log('✓ OG image generated successfully at public/og-image.png');
  })
  .catch(err => {
    console.error('Error generating OG image:', err);
    process.exit(1);
  });
