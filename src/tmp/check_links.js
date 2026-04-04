const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const tags = content.match(/<a[\s>][^>]*>|<\/a>/gi);
if (!tags) {
  console.log('No tags found');
  process.exit();
}
let depth = 0;
tags.forEach((tag, i) => {
  if (tag.toLowerCase().startsWith('<a')) {
    if (depth > 0) console.log('NESTED A found at tag #' + i + ': ' + tag);
    depth++;
  } else {
    depth--;
    if (depth < 0) {
      console.log('UNMATCHED /A found at tag #' + i);
      depth = 0;
    }
  }
});
console.log('Finished');
