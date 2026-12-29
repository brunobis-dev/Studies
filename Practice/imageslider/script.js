const DELAY = 3000;
const MIN_SWIPE = 40; // distância mínima, em pixels, para contar como arrasto

const $slider = document.querySelector('.slider');
const $sliderContainer = document.querySelector('.slider-container');
const $imageContainer = document.querySelector('.image-container');
const $images = [...$imageContainer.querySelectorAll('img')];
const $dotsContainer = document.querySelector('.dots');
const $play = document.querySelector('.play');

const hasMouse = window.matchMedia('(hover: hover)').matches;

let currentImg = 0;
let timeout;
// Começa parado para quem configurou o sistema para reduzir animações
let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cria uma bolinha para cada foto
const $dots = $images.map((image, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Foto ${index + 1} de ${$images.length}`);
    dot.addEventListener('click', () => goTo(index));
    $dotsContainer.append(dot);
    return dot;
});

function goTo(index) {
    // O resto da divisão faz a última foto voltar para a primeira, e vice-versa
    currentImg = (index + $images.length) % $images.length;
    $imageContainer.style.transform = `translateX(-${currentImg * 100}%)`;

    $images.forEach((image, i) => image.setAttribute('aria-hidden', i !== currentImg));
    $dots.forEach((dot, i) => dot.setAttribute('aria-current', i === currentImg));
    schedule();
}

// Espera enquanto a pessoa está com o mouse em cima ou navegando pelo teclado
function isInUse() {
    return (hasMouse && $slider.matches(':hover')) || $slider.querySelector(':focus-visible') !== null;
}

function schedule() {
    clearTimeout(timeout);
    if (playing && !isInUse() && !document.hidden) {
        timeout = setTimeout(() => goTo(currentImg + 1), DELAY);
    }
}

function setPlaying(value) {
    playing = value;
    $play.textContent = playing ? 'Pausar' : 'Reproduzir';
    schedule();
}

document.querySelector('.prev').addEventListener('click', () => goTo(currentImg - 1));
document.querySelector('.next').addEventListener('click', () => goTo(currentImg + 1));
$play.addEventListener('click', () => setPlaying(!playing));

$slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        goTo(currentImg - 1);
    } else if (event.key === 'ArrowRight') {
        goTo(currentImg + 1);
    }
});

['mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach((type) => {
    $slider.addEventListener(type, schedule);
});
document.addEventListener('visibilitychange', schedule);

// Arrastar com o dedo
let touchStartX = 0;
$sliderContainer.addEventListener('touchstart', (event) => {
    touchStartX = event.touches[0].clientX;
}, { passive: true });
$sliderContainer.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) >= MIN_SWIPE) {
        goTo(currentImg + (distance < 0 ? 1 : -1));
    }
});

setPlaying(playing);
goTo(0);
