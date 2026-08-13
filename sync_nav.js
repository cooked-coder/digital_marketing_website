const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/harsh/OneDrive/Desktop/testwebsite';

const standardNav = `
<!-- TopNavBar -->
<nav class="fixed top-0 w-full z-50 bg-[#121414] border-b border-[#444748] px-6 md:px-16 py-3 flex justify-between items-center" style="margin: 0 auto; left: 0; right: 0; max-width: 1600px;">
    <div class="text-2xl md:text-3xl text-[#e2e2e2] uppercase antialiased" style="font-family: 'Bebas Neue', sans-serif; line-height: 1.1; padding-bottom: 4px; padding-top: 4px; letter-spacing: 1px;">AURELIA</div>
    <div class="hidden md:flex gap-8 lg:gap-12 items-center absolute left-1/2 -translate-x-1/2">
        <a class="nav-link text-[#c4c7c7] text-xs uppercase tracking-widest hover:text-[#ff7819] transition-colors duration-300 antialiased" style="font-family: 'Geist', sans-serif;" href="index.html">Home</a>
        <a class="nav-link text-[#c4c7c7] text-xs uppercase tracking-widest hover:text-[#ff7819] transition-colors duration-300 antialiased" style="font-family: 'Geist', sans-serif;" href="services.html">Services</a>
        <a class="nav-link text-[#c4c7c7] text-xs uppercase tracking-widest hover:text-[#ff7819] transition-colors duration-300 antialiased" style="font-family: 'Geist', sans-serif;" href="portfolio.html">Portfolio</a>
        <a class="nav-link text-[#c4c7c7] text-xs uppercase tracking-widest hover:text-[#ff7819] transition-colors duration-300 antialiased" style="font-family: 'Geist', sans-serif;" href="about.html">About Us</a>
        <a class="nav-link text-[#c4c7c7] text-xs uppercase tracking-widest hover:text-[#ff7819] transition-colors duration-300 antialiased" style="font-family: 'Geist', sans-serif;" href="contact.html">Contact</a>
    </div>
    <button class="bg-[#ff7819] text-[#121414] font-bold text-[10px] px-8 py-2 transition-transform hover:scale-105 active:scale-95 uppercase tracking-widest antialiased" style="font-family: 'Geist', sans-serif;">
        START A PROJECT
    </button>
</nav>
`;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // Replace the nav block
    content = content.replace(/<nav[\s\S]*?<\/nav>/, standardNav.trim());
    
    fs.writeFileSync(path.join(dir, file), content);
    console.log('Fixed clipping and pixelation in nav for', file);
});
