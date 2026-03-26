const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'public/images/products');
const destDir = path.join(__dirname, 'public/images/blogs');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const mappings = {
  'mistakes.jpg': 'b9-acc-concrete-315x315.jpg',
  'fake-materials.jpg': 'real-estate.jpg',
  'slab-construction.jpg': 'constructoin-materials5-770x440.jpg',
  'price-trends.jpg': 'guide.jpg'
};

for (const [targetName, sourceName] of Object.entries(mappings)) {
  const sourcePath = path.join(srcDir, sourceName);
  const destPath = path.join(destDir, targetName);
  
  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`Copied ${sourceName} -> ${targetName}`);
  }
}
