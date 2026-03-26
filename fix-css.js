const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
let globalCssContent = '\n/* Extracted JSX Styles */\n';

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Match <style jsx>{` ... `}</style>
      const styleRegex = /<style\s+jsx>\{`([\s\S]*?)`\}<\/style>/g;
      let match;
      let modified = false;
      
      while ((match = styleRegex.exec(content)) !== null) {
        globalCssContent += `\n/* From ${path.basename(fullPath)} */\n`;
        globalCssContent += match[1] + '\n';
        modified = true;
      }
      
      if (modified) {
        const newContent = content.replace(/<style\s+jsx>\{`[\s\S]*?`\}<\/style>/g, '');
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Extracted styles from ${fullPath}`);
      }
    }
  }
}

walk(srcDir);

const globalsPath = path.join(srcDir, 'app', 'globals.css');
fs.appendFileSync(globalsPath, globalCssContent);
console.log('Appended to globals.css');
