const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'mitaly.framer.website');
const targetDir = path.join(__dirname, '..', 'public', 'framer');

// Create target dir
fs.mkdirSync(targetDir, { recursive: true });

// Fix paths in HTML content
function fixHtmlPaths(content, relativeDepth) {
    // Fix relative ../framerusercontent.com/ → https://framerusercontent.com/
    content = content.replace(/\.\.\/framerusercontent\.com\//g, 'https://framerusercontent.com/');
    
    // Fix relative ../fonts.gstatic.com/ → https://fonts.gstatic.com/
    content = content.replace(/\.\.\/fonts\.gstatic\.com\//g, 'https://fonts.gstatic.com/');
    
    // Fix relative ../fonts.googleapis.com/ → https://fonts.googleapis.com/
    content = content.replace(/\.\.\/fonts\.googleapis\.com\//g, 'https://fonts.googleapis.com/');
    
    // Fix any other relative ../ CDN paths
    content = content.replace(/\.\.\/cdn\./g, 'https://cdn.');
    
    // Fix internal page links: href="about.html" → href="/framer/about.html"
    // But don't touch external links or anchor links
    content = content.replace(/href="(?!http|#|\/\/|mailto:)([^"]+\.html)"/g, 'href="/framer/$1"');
    content = content.replace(/href='(?!http|#|\/\/|mailto:)([^']+\.html)'/g, "href='/framer/$1'");

    return content;
}

// Copy directory recursively
function copyDir(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    const items = fs.readdirSync(src);
    
    for (const item of items) {
        const srcPath = path.join(src, item);
        const destPath = path.join(dest, item);
        const stat = fs.statSync(srcPath);
        
        if (stat.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            if (item.endsWith('.html')) {
                let content = fs.readFileSync(srcPath, 'utf8');
                content = fixHtmlPaths(content);
                fs.writeFileSync(destPath, content, 'utf8');
                console.log(`Fixed and copied: ${item}`);
            } else {
                fs.copyFileSync(srcPath, destPath);
                console.log(`Copied: ${item}`);
            }
        }
    }
}

// Check if source dir exists
if (!fs.existsSync(sourceDir)) {
    console.error('Source directory not found:', sourceDir);
    process.exit(1);
}

console.log('Copying Framer site to public/framer/...');
copyDir(sourceDir, targetDir);
console.log('\nDone! Framer site copied to public/framer/');
console.log('Files available at:');
console.log('  /framer/index.html → Home page');
console.log('  /framer/about.html → About page');
console.log('  /framer/works.html → Works page');
console.log('  /framer/blog.html → Blog page');
console.log('  /framer/contact.html → Contact page');
console.log('  /framer/pricing.html → Pricing page');
console.log('  /framer/services.html → Services page');
