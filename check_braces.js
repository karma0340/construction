const fs = require('fs');
const css = fs.readFileSync('src/app/globals.css', 'utf8');
let open = 0;
let lines = css.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  for (let j = 0; j < line.length; j++) {
    if (line[j] === '{') open++;
    if (line[j] === '}') open--;
  }
  if (open < 0) {
    console.log(`Unmatched closing brace at line ${i + 1}`);
    open = 0; // reset
  }
}
if (open > 0) {
  console.log(`Missing closing brace(s). Depth at end: ${open}`);
} else {
  console.log(`Braces are perfectly balanced!`);
}
