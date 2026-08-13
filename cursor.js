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
