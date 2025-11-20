// Simple script to generate placeholder icon files
// Run with: node generate-icons.js

const fs = require('fs');
const path = require('path');

// Simple 1x1 PNG in base64 (purple gradient placeholder)
// This is a minimal valid PNG that browsers will accept
const base64PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';

const sizes = [16, 48, 128];
const iconsDir = path.join(__dirname, 'icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir);
}

// Create placeholder PNG files
sizes.forEach(size => {
  const buffer = Buffer.from(base64PNG, 'base64');
  const filePath = path.join(iconsDir, `icon${size}.png`);
  fs.writeFileSync(filePath, buffer);
  console.log(`Created ${filePath}`);
});

console.log('\nPlaceholder icons created!');
console.log('Note: These are minimal placeholders. For production, create proper icons at 16x16, 48x48, and 128x128.');
