// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    const navUl = document.querySelector('nav ul');

    mobileMenuIcon.addEventListener('click', function() {
        navUl.classList.toggle('active');
        // Animate hamburger to X
        const spans = mobileMenuIcon.querySelectorAll('span');
        spans.forEach(span => span.classList.toggle('active'));
        // ---- NEW: keep ARIA expanded state in sync ----
        const expanded = navUl.classList.contains('active');
        mobileMenuIcon.setAttribute('aria-expanded', expanded);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Adjust for header height
                        behavior: 'smooth'
                    });
                    // Close mobile menu if open
                    if (navUl.classList.contains('active')) {
                        navUl.classList.remove('active');
                        const spans = mobileMenuIcon.querySelectorAll('span');
                        spans.forEach(span => span.classList.remove('active'));
                        // Update ARIA when closing via link click
                        mobileMenuIcon.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (pageYOffset >= sectionTop - 100 && pageYOffset < sectionTop + sectionHeight - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
});