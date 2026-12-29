const panels = [...document.querySelectorAll('.panel')];
const viewer = document.querySelector('.viewer');
const viewerImage = document.querySelector('.viewer-image');

let current = 0;

function show(index) {
    // O resto da divisão faz a última imagem voltar para a primeira, e vice-versa
    current = (index + panels.length) % panels.length;
    const image = panels[current].querySelector('img');
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;
}

panels.forEach((panel, index) => {
    panel.addEventListener('click', () => {
        show(index);
        viewer.showModal(); // o <dialog> já fecha com Esc e devolve o foco
    });
});

viewer.querySelector('.previous').addEventListener('click', () => show(current - 1));
viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());

viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        show(current - 1);
    } else if (event.key === 'ArrowRight') {
        show(current + 1);
    }
});

// Clique fora da imagem e dos botões
viewer.addEventListener('click', (event) => {
    if (event.target === viewer) {
        viewer.close();
    }
});
