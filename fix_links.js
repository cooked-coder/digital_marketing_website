const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/harsh/OneDrive/Desktop/testwebsite';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    // Fix the malformed hrefs
    content = content.replace(/href="#"href="([^"]+)"/g, 'href="$1"');
    // Just in case there is a space
    content = content.replace(/href="#" href="([^"]+)"/g, 'href="$1"');

    // Also let's check for any remaining '#' links that should be updated
    // In case the initial replace didn't catch them. We'll do a simple replace
    content = content.replace(/href="#"([^>]*>)\s*Home/g, 'href="index.html"$1Home');
    content = content.replace(/href="#"([^>]*>)\s*Services/g, 'href="services.html"$1Services');
    content = content.replace(/href="#"([^>]*>)\s*Portfolio/g, 'href="portfolio.html"$1Portfolio');
    content = content.replace(/href="#"([^>]*>)\s*About Us/g, 'href="about.html"$1About Us');
    content = content.replace(/href="#"([^>]*>)\s*Contact/g, 'href="contact.html"$1Contact');

    fs.writeFileSync(path.join(dir, file), content);
    console.log('Fixed links in', file);
});
