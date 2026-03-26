const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'public/images/products');
const destDir = path.join(__dirname, 'public/images/categories');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Map the expected category filenames to available downloaded images
const mappings = {
  'tmt-steel.jpg': 'constructoin-materials1-770x440.jpg',
  'cement.jpg': 'b9-nagarjuna-opc-315x315.jpg',
  'red-bricks.jpg': 'constructoin-materials2-770x440.jpg',
  'sand.jpg': 'constructoin-materials3-770x440.jpg',
  'aac-blocks.jpg': 'constructoin-materials4-770x440.jpg',
  'roofing.jpg': 'real-estate.jpg'
};

for (const [targetName, sourceName] of Object.entries(mappings)) {
  const sourcePath = path.join(srcDir, sourceName);
  const destPath = path.join(destDir, targetName);
  
  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`Copied ${sourceName} -> ${targetName}`);
  } else {
    console.log(`Source missing: ${sourceName}`);
  }
}
