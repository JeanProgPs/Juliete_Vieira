// Preloader: aguarda o load real da página, com mínimo de 400ms para a animação
(function() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const minDelay = 400;
    const start = Date.now();

    window.addEventListener('load', function() {
        const elapsed = Date.now() - start;
        const remaining = Math.max(0, minDelay - elapsed);
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, remaining);
    });
})();

// Navbar sticky
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
});

// Hambúrguer menu
(function() {
    const hamburger = document.getElementById('navHamburger');
    const navLinks  = document.getElementById('navLinks');
    if (!hamburger || !navLinks) return;

    function openMenu() {
        hamburger.classList.add('open');
        navLinks.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // trava scroll de fundo
    }

    function closeMenu() {
        hamburger.classList.remove('open');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function() {
        const isOpen = navLinks.classList.contains('active');
        isOpen ? closeMenu() : openMenu();
    });

    // Fecha ao clicar em qualquer link de navegação
    document.querySelectorAll('.nav-close-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Fecha ao pressionar Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeMenu();
    });
})();

// Parallax sutil na imagem do Sobre
document.addEventListener('mousemove', (e) => {
    const parallaxImg = document.querySelector('.parallax-img');
    if (parallaxImg) {
        const speed = 2;
        const x = (window.innerWidth  - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        parallaxImg.style.transform = `translateX(${x}px) translateY(${y}px) scale(1.05)`;
    }
});

document.addEventListener('DOMContentLoaded', function() {

    // Ano dinâmico no footer
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Scroll animations com IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Smooth scroll para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
