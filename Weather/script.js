const APIKey = '61d4994db68b5d1a4343473ea7f204e8';

const container = document.querySelector('.container');
const input = document.querySelector('.search-box input');
const search = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');
const errorMessage = document.querySelector('.not-found .error-message');

const image = document.querySelector('.weather-box img');
const temperature = document.querySelector('.weather-box .temperature');
const description = document.querySelector('.weather-box .description');
const humidity = document.querySelector('.weather-details .humidity span');
const wind = document.querySelector('.weather-details .wind span');

const icons = {
    Clear: 'images/clear.png',
    Clouds: 'images/cloud.png',
    Rain: 'images/rain.png',
    Drizzle: 'images/rain.png',
    Thunderstorm: 'images/rain.png',
    Snow: 'images/snow.png',
    Mist: 'images/mist.png',
    Haze: 'images/mist.png',
    Fog: 'images/mist.png',
    Smoke: 'images/mist.png',
    Dust: 'images/mist.png',
    Sand: 'images/mist.png',
    Ash: 'images/mist.png',
    Squall: 'images/cloud.png',
    Tornado: 'images/cloud.png'
};

// Remove and re-add the class so the animation plays again on every search.
function fadeIn(element) {
    element.classList.remove('fadeIn');
    void element.offsetWidth;
    element.classList.add('fadeIn');
}

function showError(message) {
    container.style.height = '400px';
    weatherBox.style.display = 'none';
    weatherDetails.style.display = 'none';
    errorMessage.textContent = message;
    error404.style.display = 'block';
    fadeIn(error404);
}

function showWeather(json) {
    error404.style.display = 'none';
    error404.classList.remove('fadeIn');

    const condition = json.weather[0].main;
    image.src = icons[condition] || 'images/cloud.png';
    image.alt = json.weather[0].description;

    temperature.innerHTML = `${Math.round(json.main.temp)}<span>ºC</span>`;
    description.textContent = json.weather[0].description;
    humidity.textContent = `${json.main.humidity}%`;
    // With units=metric the API returns wind speed in m/s.
    wind.textContent = `${Math.round(json.wind.speed * 3.6)}Km/h`;

    weatherBox.style.display = '';
    weatherDetails.style.display = '';
    fadeIn(weatherBox);
    fadeIn(weatherDetails);
    container.style.height = '598px';
}

function searchWeather() {
    const city = input.value.trim();

    if (city === '')
        return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${APIKey}`;

    fetch(url)
        .then(response => response.json())
        .then(json => {
            const code = String(json.cod);

            if (code === '404') {
                showError('Oops! Invalid location :/');
                return;
            }
            if (code === '401') {
                showError('Invalid API key.');
                return;
            }
            if (code !== '200') {
                showError(json.message || 'Something went wrong.');
                return;
            }

            showWeather(json);
        })
        .catch(() => showError('Network error. Try again.'));
}

search.addEventListener('click', searchWeather);

input.addEventListener('keydown', event => {
    if (event.key === 'Enter')
        searchWeather();
});
