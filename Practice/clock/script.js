const time = document.getElementById('time');
const hours = document.getElementById('hours');
const minutes = document.getElementById('minutes');
const seconds = document.getElementById('seconds');
const date = document.getElementById('date');

const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' });

// 7 vira "07"
function twoDigits(number) {
    return String(number).padStart(2, '0');
}

function updateClock() {
    const now = new Date();

    hours.textContent = twoDigits(now.getHours());
    minutes.textContent = twoDigits(now.getMinutes());
    seconds.textContent = twoDigits(now.getSeconds());
    time.dateTime = `${hours.textContent}:${minutes.textContent}:${seconds.textContent}`;
    date.textContent = dateFormat.format(now);

    // Espera só o que falta para o próximo segundo, assim o relógio não atrasa nem pula números
    setTimeout(updateClock, 1000 - now.getMilliseconds());
}

updateClock();
