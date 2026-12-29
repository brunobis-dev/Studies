const menu = document.querySelector('.menu');
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.menu-links');

// O CSS mostra ou esconde os links de acordo com o aria-expanded do botão
function setOpen(open) {
    toggle.setAttribute('aria-expanded', open);
}

function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
}

toggle.addEventListener('click', () => setOpen(!isOpen()));

// Fecha ao escolher um link
links.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
        setOpen(false);
    }
});

// Fecha ao clicar fora do menu
document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) {
        setOpen(false);
    }
});

// Fecha com Esc e devolve o foco para o botão
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
    }
});
