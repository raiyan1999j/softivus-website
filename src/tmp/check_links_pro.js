const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const tags = [...content.matchAll(/<(/?a|/?button|/?p|/?div|/?h[1-6]|/?section|/?article|/?span)[^>]*>/gi)];

let stack = [];
tags.forEach((match, i) => {
    let tag = match[0].trim().toLowerCase();
    if (tag.startsWith('<a ')) {
        if (stack.includes('a')) {
            console.log(`NESTED A at tag #${i}, index ${match.index}: ${tag}`);
        }
        stack.push('a');
    } else if (tag.startsWith('</a')) {
        let last = stack.pop();
        if (last !== 'a') {
            console.log(`UNEXPECTED /A at index ${match.index}: ${tag}. Last was ${last}`);
        }
    } else if (tag.startsWith('</')) {
        let tagName = tag.substring(2, tag.length - 1).split(' ')[0];
        let last = stack.pop();
        if (last !== tagName) {
            console.log(`MISMATCH at index ${match.index}: ${tag}. Expected /${last}`);
        }
    } else {
        let tagName = tag.substring(1, tag.length - 1).split(' ')[0];
        stack.push(tagName);
    }
});
console.log('Finished');
