const fs = require('fs');
const content = fs.readFileSync('../dist/index.html', 'utf8');
const regex = /<(\/)?(a|button|p|div|h[1-6]|section|article|span)[\s>]/gi;

let aDepth = 0;
let match;
while ((match = regex.exec(content)) !== null) {
    let matches = match[0].toLowerCase();
    let is_closing = match[1] === '/';
    let tag = match[2].toLowerCase();

    if (tag === 'a') {
        if (!is_closing) {
            aDepth++;
            if (aDepth > 1) {
                console.log(`NESTED A in DIST at index ${match.index}: ${matches}`);
                // Find line and column
                let slice = content.substring(0, match.index);
                let lines = slice.split('\n');
                console.log(`Line: ${lines.length}, Column: ${lines[lines.length-1].length + 1}`);
            }
        } else {
            aDepth--;
        }
    }
}
console.log('Finished');
