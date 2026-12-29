const header = document.querySelector('.header');
const toggle = document.querySelector('.menu-toggle');
const toggleIcon = toggle.querySelector('i');
const navLinks = document.querySelectorAll('.navbar a');

// Menu do celular: o CSS mostra os links quando aria-expanded é "true"
function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', open);
    toggleIcon.classList.toggle('bx-menu', !open);
    toggleIcon.classList.toggle('bx-x', open);
}

function isMenuOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
}

toggle.addEventListener('click', () => setMenuOpen(!isMenuOpen()));

document.addEventListener('click', (event) => {
    // Fecha ao escolher um link ou clicar fora do cabeçalho
    if (event.target.closest('.navbar a') || !header.contains(event.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
        setMenuOpen(false);
        toggle.focus();
    }
});

// Destaca no menu a seção que está no meio da tela
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.hash === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-50% 0px -50% 0px' });

document.querySelectorAll('section').forEach((section) => observer.observe(section));
