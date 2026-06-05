document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------
    // 1. Mobile Menu Toggle Logic
    // ----------------------------------------------------
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu-list');
    const toggleIcon = document.getElementById('toggle-icon');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle menu icon between burger and 'X' using Lucide
            const isOpen = navMenu.classList.contains('active');
            if (isOpen) {
                toggleIcon.setAttribute('data-lucide', 'x');
            } else {
                toggleIcon.setAttribute('data-lucide', 'menu');
            }
            // Re-render the icon
            lucide.createIcons();
        });

        // Close menu when a link is clicked (mobile)
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                toggleIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // ----------------------------------------------------
    // 2. Active Navigation Highlight on Scroll
    // ----------------------------------------------------
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger highlight when section occupies middle of screen
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${activeId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ----------------------------------------------------
    // 3. Navbar Styling Change on Scroll
    // ----------------------------------------------------
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ----------------------------------------------------
    // 4. Subtitle Typing Effect Logic
    // ----------------------------------------------------
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = ["Full Stack Developer", "UI/UX Designer", "Problem Solver"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000; // Pause between words
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start the typing animation
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    // ----------------------------------------------------
    // 5. Contact Form Simulation (Validation & Success Popup)
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const formSuccessMessage = document.getElementById('form-success-message');
    const closeSuccessBtn = document.getElementById('close-success-btn');

    if (contactForm && formSuccessMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent standard page reload

            // Basic validation check
            const nameInput = document.getElementById('form-name').value.trim();
            const emailInput = document.getElementById('form-email').value.trim();
            const messageInput = document.getElementById('form-message').value.trim();

            if (!nameInput || !emailInput || !messageInput) {
                alert('Please fill out all required fields.');
                return;
            }

            // Simulate form submission status change
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span><i data-lucide="loader-2" class="spin-icon"></i>`;
            lucide.createIcons();

            // Add simple rotation keyframes styles to rotate the loader icon dynamically
            if (!document.getElementById('spin-style')) {
                const style = document.createElement('style');
                style.id = 'spin-style';
                style.innerHTML = `
                    @keyframes spin { 100% { transform: rotate(360deg); } }
                    .spin-icon { animation: spin 1s linear infinite; }
                `;
                document.head.appendChild(style);
            }

            // Simulate network delay (1.5 seconds)
            setTimeout(() => {
                // Reset submit button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                lucide.createIcons();

                // Hide form and show success message
                contactForm.classList.add('hidden');
                formSuccessMessage.classList.remove('hidden');
            }, 1500);
        });

        // Close success state & show clean form again
        if (closeSuccessBtn) {
            closeSuccessBtn.addEventListener('click', () => {
                contactForm.reset();
                formSuccessMessage.classList.add('hidden');
                contactForm.classList.remove('hidden');
            });
        }
    }
});
