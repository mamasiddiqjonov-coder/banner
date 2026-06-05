const sharp = require('sharp');
const fs = require('fs');

const svg = fs.readFileSync('banner.svg');

sharp(svg, { density: 300 })
  .resize(1080, 1920)
  .png()
  .toFile('banner.png')
  .then(() => console.log('banner.png yaratildi (1080x1920)'))
  .catch(err => { console.error(err); process.exit(1); });
