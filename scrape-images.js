const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const delay = ms => new Promise(r => setTimeout(r, ms));

async function downloadImage(url, dest) {
  try {
    const res = await axios({ url, responseType: 'stream' });
    await new Promise((resolve, reject) => {
      res.data.pipe(fs.createWriteStream(dest))
        .on('finish', resolve)
        .on('error', reject);
    });
    console.log(`Downloaded: ${path.basename(dest)}`);
  } catch(e) {
    console.error(`Failed to download: ${url}`);
  }
}

async function scrape() {
  const targetDir = path.join(__dirname, 'public', 'images');
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  
  const targetCategoryDir = path.join(targetDir, 'categories');
  if (!fs.existsSync(targetCategoryDir)) fs.mkdirSync(targetCategoryDir, { recursive: true });
  
  const targetProductDir = path.join(targetDir, 'products');
  if (!fs.existsSync(targetProductDir)) fs.mkdirSync(targetProductDir, { recursive: true });

  const urls = [
    'https://builders9.com/',
    'https://builders9.com/shop/',
    'https://builders9.com/product-category/cement/',
    'https://builders9.com/product-category/tmt-steel/'
  ];
  
  let totalDownloaded = 0;

  for (const url of urls) {
    console.log('Fetching', url);
    try {
      const { data } = await axios.get(url, {
         headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
      });
      const $ = cheerio.load(data);
      const images = [];
      $('img').each((i, el) => {
        let src = $(el).attr('data-lazy-src') || $(el).attr('data-src') || $(el).attr('src');
        if (src && src.startsWith('http') && !src.includes('svg') && !src.includes('logo')) {
          images.push(src);
        }
      });
      
      const uniqueImages = [...new Set(images)].slice(0, 15); // Top 15 standard images from page
      for (const src of uniqueImages) {
        try {
          const urlObj = new URL(src);
          let name = path.basename(urlObj.pathname);
          // decode url
          name = decodeURIComponent(name);
          
          let dest;
          if (url.includes('product-category')) dest = path.join(targetProductDir, name);
          else dest = path.join(targetDir, name);
          
          if (!fs.existsSync(dest)) {
            await downloadImage(src, dest);
            totalDownloaded++;
            await delay(300);
          }
        } catch(e) {}
      }
    } catch(e) {
       console.error("Error fetching", url, e.message);
    }
  }
  console.log(`Finished cloning ${totalDownloaded} images.`);
}

scrape();
