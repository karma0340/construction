const fs = require('fs');
const css = fs.readFileSync('src/app/globals.css', 'utf8');

let lines = css.split('\n');
let insideQuote = false;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  for (let j = 0; j < line.length; j++) {
    if (line[j] === '"' && (j === 0 || line[j-1] !== '\\')) {
      insideQuote = !insideQuote;
    }
  }
  if (insideQuote) {
    console.log(`Unclosed double quote started before or on line ${i + 1}`);
    // break;
  }
}
