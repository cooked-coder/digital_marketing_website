const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/harsh/OneDrive/Desktop/testwebsite';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    // Simple string replacements for the nav links
    content = content.replace(/>Home<\/a>/g, 'href="index.html">Home</a>');
    content = content.replace(/>Services<\/a>/g, 'href="services.html">Services</a>');
    content = content.replace(/>Portfolio<\/a>/g, 'href="portfolio.html">Portfolio</a>');
    content = content.replace(/>About Us<\/a>/g, 'href="about.html">About Us</a>');
    content = content.replace(/>Contact<\/a>/g, 'href="contact.html">Contact</a>');
    
    // fix the hrefs
    content = content.replace(/href="#" href="index.html"/g, 'href="index.html"');
    content = content.replace(/href="#" href="services.html"/g, 'href="services.html"');
    content = content.replace(/href="#" href="portfolio.html"/g, 'href="portfolio.html"');
    content = content.replace(/href="#" href="about.html"/g, 'href="about.html"');
    content = content.replace(/href="#" href="contact.html"/g, 'href="contact.html"');

    fs.writeFileSync(path.join(dir, file), content);
    console.log('Updated links in', file);
});
