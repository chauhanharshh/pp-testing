const fs = require('fs');
const path = require('path');

function replaceTextInDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceTextInDirectory(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.js') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let newContent = content;
            
            // Replace exact cases first
            newContent = newContent.replace(/Mitaly/g, 'PromoPartners Marketing');
            newContent = newContent.replace(/mitaly/g, 'promopartners marketing');
            newContent = newContent.replace(/MITALY/g, 'PROMOPARTNERS MARKETING');

            if (content !== newContent) {
                fs.writeFileSync(fullPath, newContent, 'utf8');
                console.log(`Updated ${fullPath}`);
            }
        }
    }
}

replaceTextInDirectory(path.join(__dirname, '..', 'src', 'app'));
console.log("Replacement complete.");
