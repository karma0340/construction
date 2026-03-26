const fs = require('fs');
const css = fs.readFileSync('src/app/globals.css', 'utf8');

const regex = /\/\*/g;
let match;
let openComments = 0;
while ((match = regex.exec(css)) !== null) {
  openComments++;
}
const regex2 = /\*\//g;
let closeComments = 0;
while ((match = regex2.exec(css)) !== null) {
  closeComments++;
}

console.log(`Open comments: ${openComments}, Close comments: ${closeComments}`);

// Also check for unclosed quotes
let singleQuotes = (css.match(/'/g) || []).length;
let doubleQuotes = (css.match(/"/g) || []).length;
console.log(`Single quotes: ${singleQuotes}, Double quotes: ${doubleQuotes}`);
