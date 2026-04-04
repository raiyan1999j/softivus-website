import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Simple stack-based tag checker
stack = []
tags = re.findall(r'<(/?a|/?div|/?p|/?section|/?article|/?h[1-6]|/?span|/?button)[^>]*>', content)

for tag in tags:
    if tag.startswith('<a'):
        if 'a' in stack:
            print(f"Error: Nested <a> tag found: {tag}")
        stack.append('a')
    elif tag.startswith('</a'):
        if 'a' in stack:
            stack.pop()
        else:
            print("Error: Closing </a> without opening <a>")

print("Check finished.")
