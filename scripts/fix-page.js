const fs = require('fs');
const path = require('path');

const pagePath = path.join(__dirname, '..', 'src', 'app', 'page.tsx');
let content = fs.readFileSync(pagePath, 'utf8');

// The line length is huge, so we use string replacements
content = content.replace(/"opacity":"0\.001"/g, '"opacity":"1"');

// Fix invalid DOM property fetchpriority to fetchPriority
content = content.replace(/fetchpriority=/g, 'fetchPriority=');

// Remove <html>, </html>, <head>, </head>, <body>, </body> if they exist inside the JSX
content = content.replace(/<html[^>]*>/gi, '');
content = content.replace(/<\/html>/gi, '');
content = content.replace(/<head[^>]*>/gi, '');
content = content.replace(/<\/head>/gi, '');
content = content.replace(/<body[^>]*>/gi, '<div id="main">');
content = content.replace(/<\/body>/gi, '</div>');

// Remove the Framer hydration script which crashes Next.js
content = content.replace(/<script[^>]*script_main[^>]*><\/script>/gi, '');

fs.writeFileSync(pagePath, content, 'utf8');
console.log("Fixed page.tsx");
