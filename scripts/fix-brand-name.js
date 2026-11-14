const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'public', 'framer', 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

const before = html;

// Replace all instances of Mitaly brand name in the animation/intro section
// This covers all SSR variants (mobile, tablet, desktop)
html = html.replace(/>Mitaly</g, '>PromoPartners<');

const count = (before.match(/>Mitaly</g) || []).length;
fs.writeFileSync(filePath, html, 'utf8');
console.log(`Replaced ${count} instances of "Mitaly" with "PromoPartners" in index.html`);
