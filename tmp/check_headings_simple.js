const fs = require('fs');
const path = require('path');

function checkHeadings(f) {
  const content = fs.readFileSync(f, 'utf8');
  const headingRegex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match,
    headings = [];
  while ((match = headingRegex.exec(content)) !== null) {
    headings.push({ level: parseInt(match[1]), text: match[2].trim(), line: content.substring(0, match.index).split('\n').length });
  }
  let last = 0;
  headings.forEach((h) => {
    if (h.level > last + 1) {
      console.log(`[${f}] L${h.line}: h${last} -> h${h.level} "${h.text.substring(0, 30)}"`);
    }
    last = h.level;
  });
}

const files = ['src/index.html', 'src/about.html', 'src/services.html', 'src/work.html'];
files.forEach((f) => {
  if (fs.existsSync(f)) checkHeadings(f);
});
