// ==========================================================================
// PURE VANILLA JAVASCRIPT LOGIC - RESPONSIVE ARCHITECT (NO FRAMEWORKS)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DOM ELEMENTS SELECTION ---
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const ctaButtons = document.querySelectorAll('.cta-btn, .hero button');
    const contactForm = document.querySelector('.contact-form');

    // --- 2. MOBILE NAVIGATION MENU TOGGLE LOGIC ---
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            // Check karte hain ki abhi menu hidden hai ya visible
            const isMenuOpen = navLinks.style.display === 'flex';
            
            if (isMenuOpen) {
                navLinks.style.display = 'none';
                menuBtn.textContent = '☰'; // Default state icon
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.width = '100%';
                navLinks.style.marginTop = '1rem';
                menuBtn.textContent = '✕'; // Close state icon
            }
        });

        // Responsive behavior tracking: Agar screen badi ho jaye to inline style clean karna
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                navLinks.style.display = '';
                navLinks.style.flexDirection = '';
                menuBtn.textContent = '☰';
            }
        });
    }

    // --- 3. PREMIUM INTERACTIVE STATE ACTION (CTA) ---
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Initiating Blueprint: Let\'s architect your next premium digital experience! (Project 1 Active Paradigm Check)');
            console.log('State Metric: UI/UX standard checkpoint approved.');
        });
    });

    // --- 4. STREAMLINED CONTACT FORM CAPTURE LAYER ---
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Default page refresh rokne ke liye

            // Form data retrieve karna
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;

            // Simple verification and alert feedback state
            if (name && email && message) {
                alert(`Thank you, ${name}! Your message has been routed to our core architecture queue.`);
                console.log(`Lead Captured -> Name: ${name}, Email: ${email}`);
                contactForm.reset(); // Submitting ke baad fields blank karne ke liye
            }
        });
    }
});