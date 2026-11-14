const fs = require('fs');
const path = require('path');

function convertHtmlToJsx(html) {
    let jsx = html;
    
    // Replace class= with className=
    jsx = jsx.replace(/class=/g, 'className=');
    
    // Replace for= with htmlFor= (only in element attributes, simplified regex)
    jsx = jsx.replace(/ for=/g, ' htmlFor=');

    // SVG attributes
    const svgAttrs = [
        'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule',
        'clip-rule', 'clip-path', 'stroke-dasharray', 'stroke-dashoffset',
        'fill-opacity', 'stroke-miterlimit'
    ];
    svgAttrs.forEach(attr => {
        const camel = attr.replace(/-([a-z])/g, g => g[1].toUpperCase());
        jsx = jsx.replace(new RegExp(attr + '=', 'g'), camel + '=');
    });

    // Handle viewBox (case sensitive in React)
    jsx = jsx.replace(/viewbox=/gi, 'viewBox=');

    // Self-closing tags: <img ... >, <br>, <hr>, <input ... >
    const selfClosingTags = ['img', 'input', 'br', 'hr', 'meta', 'link'];
    selfClosingTags.forEach(tag => {
        // Regex to find <tag ... > and ensure it ends with />
        const regex = new RegExp(`<${tag}([^>]*?)(?<!/)>`, 'gi');
        jsx = jsx.replace(regex, `<${tag}$1 />`);
    });
    
    // Convert inline styles
    jsx = jsx.replace(/style="([^"]*)"/g, (match, styleString) => {
        const styleObj = {};
        const declarations = styleString.split(';');
        for (const decl of declarations) {
            const parts = decl.split(':');
            if (parts.length >= 2) {
                let key = parts[0].trim();
                let val = parts.slice(1).join(':').trim();
                if (!key) continue;
                // camelCase the key, except for css variables which start with --
                if (key.startsWith('--')) {
                    // keep as is
                } else {
                    // special cases like -webkit-
                    if (key.startsWith('-ms-')) key = key.substring(1);
                    key = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
                }
                styleObj[key] = val;
            }
        }
        return `style={${JSON.stringify(styleObj)} as any}`;
    });

    // Handle <script> and <style> tags which contain characters like { and } that break JSX
    jsx = jsx.replace(/<script([^>]*)>([\s\S]*?)<\/script>/gi, (match, attrs, content) => {
        if (!content.trim()) return match; // if empty script, leave it (but fix self closing or boolean attrs later)
        return `<script${attrs} dangerouslySetInnerHTML={{ __html: \`${content.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />`;
    });

    jsx = jsx.replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (match, attrs, content) => {
        if (!content.trim()) return match;
        return `<style${attrs} dangerouslySetInnerHTML={{ __html: \`${content.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />`;
    });

    // Handle empty boolean attributes that Next.js/SWC might complain about (e.g. data-no-nt, async, defer, crossorigin)
    jsx = jsx.replace(/\b(async|defer|crossorigin|data-no-nt)="true"/gi, '$1={true}');
    jsx = jsx.replace(/\b(async|defer|crossorigin|data-no-nt)(?=>|\s)/gi, '$1={true}');

    // Remove HTML comments
    jsx = jsx.replace(/<!--[\s\S]*?-->/g, '');

    // Strip invalid 'as="..."' attributes from standard HTML tags to prevent TS type errors
    jsx = jsx.replace(/\s+as="[^"]*"/g, '');

    return jsx;
}

const sourceFile = process.argv[2];
const targetFile = process.argv[3];

if (!sourceFile || !targetFile) {
    console.error("Usage: node convert-to-jsx.js <sourceHtml> <targetTsx>");
    process.exit(1);
}

const htmlContent = fs.readFileSync(sourceFile, 'utf8');

// We need to extract the body content, and the head content.
const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let bodyContent = bodyMatch ? bodyMatch[1] : htmlContent;

// Convert the body to JSX
const jsxContent = convertHtmlToJsx(bodyContent);

// Also extract <style> blocks from <head> to put into a global string or just inject via dangerouslySetInnerHTML
const headMatch = htmlContent.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
let stylesJsx = '';
if (headMatch) {
    const headHtml = headMatch[1];
    // Find all <style> blocks
    const styleMatches = [...headHtml.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
    const combinedStyles = styleMatches.map(m => m[1]).join('\n');
    
    // For safety and exactness, we should just inject the raw CSS string into a style tag.
    if (combinedStyles) {
        stylesJsx = `\n      <style dangerouslySetInnerHTML={{ __html: \`${combinedStyles.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />\n`;
    }
}

// Generate the Next.js page component
const componentName = path.basename(sourceFile, '.html').replace(/[^a-zA-Z0-9]/g, '');
let baseName = componentName.charAt(0).toUpperCase() + componentName.slice(1);
if (/^[0-9]/.test(baseName)) baseName = 'Page' + baseName;

const finalCode = `import React from 'react';

export default function ${baseName}Page() {
  return (
    <>
      ${stylesJsx}
      ${jsxContent}
    </>
  );
}
`;

fs.mkdirSync(path.dirname(targetFile), { recursive: true });
fs.writeFileSync(targetFile, finalCode, 'utf8');
console.log(`Converted ${sourceFile} to ${targetFile}`);
