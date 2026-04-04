const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');
let depth = 0;
lines.forEach((line, index) => {
  const opening = line.match(/<a[\s>]/gi);
  const closing = line.match(/<\/a>/gi);
  if (opening) {
    opening.forEach(() => {
      depth++;
      if (depth > 1) console.log(`NESTED A at line ${index + 1}: ${line.trim()}`);
    });
  }
  if (closing) {
    closing.forEach(() => {
      depth--;
      if (depth < 0) {
        console.log(`EXTRA /A at line ${index + 1}: ${line.trim()}`);
        depth = 0;
      }
    });
  }
});
