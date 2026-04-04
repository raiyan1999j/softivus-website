const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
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
                console.log(`NESTED A at index ${match.index}: ${matches}`);
            }
        } else {
            aDepth--;
            if (aDepth < 0) {
                console.log(`UNMATCHED /A at index ${match.index}: ${matches}`);
                aDepth = 0;
            }
        }
    }
}
console.log('Finished');
