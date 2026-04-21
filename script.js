document.addEventListener('DOMContentLoaded', () => {
    /* ===== NAVBAR SCROLL EFFECT ===== */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('visible');
        }

        // Active link on scroll
        updateActiveLink();
    });

    /* ===== MOBILE MENU TOGGLE ===== */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const mobileOverlay = document.getElementById('mobileOverlay');

    const toggleMenu = () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    };

    navToggle.addEventListener('click', toggleMenu);
    mobileOverlay.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                toggleMenu();
            }
        });
    });


    /* ===== SCROLL REVEAL ANIMATION ===== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        revealObserver.observe(el);
    });

    /* ===== ACTIVE LINK ON SCROLL ===== */
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    /* ===== LIGHTBOX FUNCTIONALITY ===== */
    window.openLightbox = (element) => {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const clickedImg = element.querySelector('img');

        lightboxImg.src = clickedImg.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = () => {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Close lightbox on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });


    /* ===== DYNAMIC YEAR ===== */
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* ===== FLOATING RESERVATION BUTTON HIDE LOGIC ===== */
    const floatingResBtn = document.getElementById('floatingResBtn');
    const contactSection = document.getElementById('iletisim');

    const handleFloatingBtn = () => {
        if (!contactSection || !floatingResBtn) return;
        
        const contactTop = contactSection.offsetTop;
        const scrollPos = window.scrollY + window.innerHeight;

        // Hide when reaching the contact section
        if (scrollPos > contactTop + 100) {
            floatingResBtn.classList.add('hidden');
        } else {
            floatingResBtn.classList.remove('hidden');
        }
    };

    window.addEventListener('scroll', handleFloatingBtn);
    handleFloatingBtn(); // Initialize state
});
