const MAX_DIGITS = 15;
const ERROR_MESSAGE = 'Erro';
const SYMBOLS = { '+': '+', '-': '−', '*': '×', '/': '÷' };

// Teclas do teclado que têm outro nome nos botões
const KEY_ALIASES = { Enter: '=', Escape: 'C', Delete: 'C', c: 'C', ',': '.' };

const resultElement = document.querySelector('.result');
const expressionElement = document.querySelector('.expression');
const calcButtons = document.querySelector('.calc-buttons');

let buffer;           // número que está na tela, como texto
let runningTotal;     // primeiro número da conta (null se ainda não há conta)
let previousOperator; // operação esperando o segundo número
let startNewNumber;   // true quando o próximo dígito deve começar outro número
let expression;       // conta mostrada acima do resultado

function reset() {
    buffer = '0';
    runningTotal = null;
    previousOperator = null;
    startNewNumber = false;
    expression = '';
}

function pressKey(key) {
    // Depois de um erro, qualquer tecla começa uma conta nova
    if (buffer === ERROR_MESSAGE) {
        reset();
    }

    if (key >= '0' && key <= '9') {
        handleDigit(key);
    } else if (key === '.') {
        handleDecimal();
    } else if (key === 'Backspace') {
        handleBackspace();
    } else if (key === '=') {
        handleEquals();
    } else if (key === 'C') {
        reset();
    } else if (key in SYMBOLS) {
        handleOperator(key);
    }

    render();
}

function beginNumberIfNeeded() {
    if (!startNewNumber) {
        return;
    }
    buffer = '0';
    startNewNumber = false;
    if (previousOperator === null) {
        expression = '';
    }
}

function handleDigit(digit) {
    beginNumberIfNeeded();
    if (buffer.replace('.', '').length >= MAX_DIGITS) {
        return;
    }
    buffer = buffer === '0' ? digit : buffer + digit;
}

function handleDecimal() {
    beginNumberIfNeeded();
    if (!buffer.includes('.')) {
        buffer += '.';
    }
}

function handleBackspace() {
    // Só apaga o que foi digitado, não um resultado pronto
    if (startNewNumber) {
        return;
    }
    buffer = buffer.slice(0, -1) || '0';
}

function handleOperator(operator) {
    // Se o segundo número ainda não foi digitado, apenas troca a operação
    if (previousOperator !== null && !startNewNumber) {
        calculate();
        if (buffer === ERROR_MESSAGE) {
            return;
        }
    }
    runningTotal = Number(buffer);
    previousOperator = operator;
    startNewNumber = true;
    expression = `${formatNumber(buffer)} ${SYMBOLS[operator]}`;
}

function handleEquals() {
    if (previousOperator === null || startNewNumber) {
        return;
    }
    expression += ` ${formatNumber(String(Number(buffer)))} =`;
    calculate();
    runningTotal = null;
    previousOperator = null;
    startNewNumber = true;
}

function calculate() {
    const current = Number(buffer);
    let result;

    switch (previousOperator) {
        case '+': result = runningTotal + current; break;
        case '-': result = runningTotal - current; break;
        case '*': result = runningTotal * current; break;
        case '/': result = runningTotal / current; break;
    }

    // Divisão por zero dá Infinity ou NaN.
    // toPrecision remove sobras como 0.1 + 0.2 = 0.30000000000000004
    buffer = Number.isFinite(result)
        ? String(Number(result.toPrecision(MAX_DIGITS)))
        : ERROR_MESSAGE;
}

// '1234.5' vira '1.234,5'
function formatNumber(text) {
    if (text === ERROR_MESSAGE) {
        return text;
    }
    if (text.includes('e')) {
        return text.replace('.', ',').replace('-', '−').replace('e-', 'e−');
    }
    const [integer, decimals] = text.split('.');
    const grouped = integer.replace('-', '−').replace(/\B(?=(\d{3})+$)/g, '.');
    return decimals === undefined ? grouped : `${grouped},${decimals}`;
}

function render() {
    const text = formatNumber(buffer);
    resultElement.textContent = text;
    expressionElement.textContent = expression;
    // O CSS usa o tamanho do texto para diminuir a letra de números longos
    resultElement.style.setProperty('--length', text.length);
}

calcButtons.addEventListener('click', (event) => {
    const button = event.target.closest('.calc-button');
    if (button) {
        pressKey(button.dataset.key);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    const key = KEY_ALIASES[event.key] ?? event.key;
    const button = calcButtons.querySelector(`[data-key="${CSS.escape(key)}"]`);
    if (!button) {
        return;
    }
    event.preventDefault();
    pressKey(key);
    button.classList.add('pressed');
    setTimeout(() => button.classList.remove('pressed'), 120);
});

reset();
render();
