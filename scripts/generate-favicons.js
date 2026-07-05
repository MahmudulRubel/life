/**
 * Generate favicon files from logo.svg
 * Run: node scripts/generate-favicons.js
 */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const LOGO = path.resolve(__dirname, "../public/logo.svg");
const PUBLIC = path.resolve(__dirname, "../public");

const svg = fs.readFileSync(LOGO);
const SIZES = [
  { name: "icon.png", size: 32 },
  { name: "favicon.ico", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
];

async function main() {
  for (const { name, size } of SIZES) {
    const dest = path.join(PUBLIC, name);
    await sharp(svg).resize(size, size).png().toFile(dest);
    console.log(`✅ ${name} (${size}x${size})`);
  }

  // Update site.webmanifest
  const manifestPath = path.join(PUBLIC, "site.webmanifest");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  manifest.icons = [
    { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    { src: "/icon.png", sizes: "32x32", type: "image/png" },
    { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  ];
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log("✅ site.webmanifest updated");
}

main().catch(console.error);
