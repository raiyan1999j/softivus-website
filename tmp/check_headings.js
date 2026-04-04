const fs = require('fs');
const path = require('path');

function checkHeadings(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  // Remove comments
  const cleanContent = content.replace(/<!--[\s\S]*?-->/g, '');

  // Find all h1-h6 tags
  const headingRegex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match;
  const headings = [];

  while ((match = headingRegex.exec(cleanContent)) !== null) {
    headings.push({
      level: parseInt(match[1]),
      text: match[2].trim().substring(0, 50).replace(/\s+/g, ' '),
      line: content.substring(0, match.index).split('\n').length,
    });
  }

  console.log(`\n--- Analysis for ${path.basename(filePath)} ---`);
  let lastLevel = null;
  for (let i = 0; i < headings.length; i++) {
    const h = headings[i];
    let error = '';
    if (lastLevel !== null && h.level > lastLevel + 1) {
      error = `   <-- ERROR: Skips from h${lastLevel} to h${h.level}`;
    }
    console.log(`L${h.line}: h${h.level} - ${h.text}${error}`);
    lastLevel = h.level;
  }
}

const files = ['src/index.html', 'src/about.html', 'src/services.html', 'src/work.html', 'src/contact.html', 'src/details.html', 'src/allwork.html', 'src/partials/header.html', 'src/partials/footer.html'];

files.forEach((f) => {
  const fullPath = path.join(process.cwd(), f);
  if (fs.existsSync(fullPath)) {
    checkHeadings(fullPath);
  }
});
