const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'src/lib/data.ts');
let dataContent = fs.readFileSync(dataPath, 'utf8');

const imageNames = [
  'acc-CEMENT-315x315.png',
  'b9-acc-concrete-315x315.jpg',
  'b9-acc-ppc-315x315.jpg',
  'b9-ambuja-opc-315x315.jpg',
  'b9-ambuja-ppc-315x315.jpg',
  'b9-bangur-ppc-1-315x315.jpg',
  'b9-birla-a1-opc-315x315.jpg',
  'b9-nagarjuna-opc-315x315.jpg'
];

let i = 0;
dataContent = dataContent.replace(/image:\s*['"]\/images\/products\/[^'"]+['"]/g, () => {
  const newImg = `/images/products/${imageNames[i % imageNames.length]}`;
  i++;
  return `image: "${newImg}"`;
});

// Also replace images array
let j = 0;
dataContent = dataContent.replace(/images:\s*\[['"]\/images\/products\/[^'"]+['"]\]/g, () => {
  const newImg = `/images/products/${imageNames[j % imageNames.length]}`;
  j++;
  return `images: ["${newImg}"]`;
});

fs.writeFileSync(dataPath, dataContent, 'utf8');
console.log('Updated data.ts images');
