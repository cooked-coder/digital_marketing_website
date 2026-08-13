const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/harsh/OneDrive/Desktop/testwebsite';

// 1. Add cursor CSS to styles.css
let stylesPath = path.join(dir, 'styles.css');
let styles = fs.readFileSync(stylesPath, 'utf8');
if (!styles.includes('.cursor-follower')) {
    styles += `\n
.cursor-follower {
    position: fixed;
    width: 24px;
    height: 24px;
    background-color: var(--tertiary, #ff7819);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    mix-blend-mode: difference;
    transition: transform 0.1s ease-out;
    transform: translate(-50%, -50%);
}
body { cursor: none !important; }
`;
    fs.writeFileSync(stylesPath, styles);
}

// 2. Create cursor.js
const cursorJsPath = path.join(dir, 'cursor.js');
const cursorJsContent = `
document.addEventListener('DOMContentLoaded', () => {
    // Remove any existing custom cursors that were hardcoded
    document.querySelectorAll('#custom-cursor, #cursor, .cursor-follower').forEach(el => el.remove());

    // Create the cursor element
    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    cursor.id = 'global-cursor';
    document.body.appendChild(cursor);

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Nav Active Link Logic
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.remove('text-[#c4c7c7]', 'hover:text-[#ff7819]');
            link.classList.add('text-[#ff7819]', 'font-bold', 'border-b-2', 'border-[#ff7819]', 'pb-1');
        }
    });

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .service-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(3)';
            cursor.style.backgroundColor = '#ffffff';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = 'var(--tertiary, #ff7819)';
        });
    });
});
`;
fs.writeFileSync(cursorJsPath, cursorJsContent.trim());

// 3. Inject cursor.js into all HTML files
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    if (!content.includes('<script src="cursor.js"></script>')) {
        content = content.replace('</body>', '    <script src="cursor.js"></script>\n</body>');
        fs.writeFileSync(path.join(dir, file), content);
        console.log('Injected cursor script into', file);
    }
});
