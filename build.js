const fs = require('fs');
const https = require('https');
const path = require('path');

const projectPath = 'C:/Users/harsh/.gemini/antigravity/brain/c661a458-4116-4d7b-9f4a-a633d138e004/.system_generated/steps/23/output.txt';
const screensPath = 'C:/Users/harsh/.gemini/antigravity/brain/c661a458-4116-4d7b-9f4a-a633d138e004/.system_generated/steps/24/output.txt';
const outputDir = 'C:/Users/harsh/OneDrive/Desktop/testwebsite';

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Extract designMd and create styles.css
const projectData = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
const designMd = projectData.designMd || '';
// very simple regex to find colors, typography isn't strictly CSS in the md but we can create variables
const colorsMatch = designMd.match(/colors:\n([\s\S]*?)typography:/);
let cssVars = ':root {\n';
if (colorsMatch && colorsMatch[1]) {
    const lines = colorsMatch[1].trim().split('\n');
    for (const line of lines) {
        const parts = line.split(':');
        if (parts.length === 2) {
            const name = parts[0].trim();
            const val = parts[1].trim().replace(/'/g, '');
            cssVars += `  --${name}: ${val};\n`;
        }
    }
}
cssVars += '}\n';

cssVars += `
body {
    background-color: var(--background);
    color: var(--on-background);
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
}
h1, h2, h3, h4, h5, h6 {
    font-family: 'Bebas Neue', cursive;
}
.label-mono {
    font-family: 'Geist', monospace;
}
`;

fs.writeFileSync(path.join(outputDir, 'styles.css'), cssVars);
console.log('Created styles.css');

// Download screens
const screensData = JSON.parse(fs.readFileSync(screensPath, 'utf8'));
const screens = screensData.screens || [];

const downloadFile = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => reject(err));
        });
    });
};

const sanitizeFilename = (name) => {
    let lower = name.toLowerCase();
    if (lower.includes('home') || lower.includes('annotated')) return 'index.html';
    if (lower.includes('about')) return 'about.html';
    if (lower.includes('contact')) return 'contact.html';
    if (lower.includes('portfolio')) return 'portfolio.html';
    if (lower.includes('service')) return 'services.html';
    return name.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.html';
};

(async () => {
    for (const screen of screens) {
        if (screen.htmlCode && screen.htmlCode.downloadUrl) {
            const filename = sanitizeFilename(screen.title);
            console.log(`Downloading ${screen.title} to ${filename}...`);
            await downloadFile(screen.htmlCode.downloadUrl, path.join(outputDir, filename));
            console.log(`Downloaded ${filename}`);
            
            // Inject CSS and fonts into the downloaded HTML
            let html = fs.readFileSync(path.join(outputDir, filename), 'utf8');
            const headInjection = `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
`;
            html = html.replace('</head>', headInjection + '</head>');
            fs.writeFileSync(path.join(outputDir, filename), html);
        }
    }
    console.log('Done downloading and processing HTML files.');
})();
