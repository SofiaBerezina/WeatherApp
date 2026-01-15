export const API_KEY = '07856c64979b45b7a75102551261001'; // Замените на свой ключ
const BASE_URL = 'https://api.weatherapi.com/v1/current.json';

async function getWeather(city) {
    const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&lang=en`
    );
    const data = await response.json();
    displayWeather(data);

    return data;
}

function weatherIcon(weather) {

    const weatherIcon = document.querySelector('.weather--icon');

    if (weather.includes('snow')) {
        weatherIcon.src = 'src/media/clouds-snow.png';
    } else if (weather.includes('sun') || weather.includes('clear')) {
        weatherIcon.src = 'src/media/sun.png';
    } else if (weather.includes('rain')) {
        weatherIcon.src = 'src/media/sun-clouds-rain.png';
    } else if (weather.includes('thunder')) {
        weatherIcon.src = 'src/media/lightning.png';
    } else {
        weatherIcon.src = 'src/media/clouds.png';
    }

}

function formatDateTime(dateString) {
    const date = new Date(dateString);

    const options = {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit'
    }

    return date.toLocaleDateString('en-EN', options);
}

function displayWeather(data) {
    const cityName = document.querySelector('.weather__city');
    const countryName = document.querySelector('.weather__country');
    const currentDate = document.querySelector('.weather__date');
    const currentTemperature = document.querySelector('.weather__temp');
    const description = document.querySelector('.weather__status');
    const humidity = document.querySelector('.humidity');
    const wind = document.querySelector('.wind-speed');
    const uv = document.querySelector('.uv-index');
    const precipitation = document.querySelector('.precipitation');
    const feelsLike = document.querySelector('.weather__feels');

    cityName.textContent = data.location.name;
    countryName.textContent = data.location.country;
    currentDate.textContent = formatDateTime(data.location.localtime);
    currentTemperature.textContent = `${Math.round(data.current.temp_c)}°`;
    description.textContent = data.current.condition.text;
    humidity.textContent = data.current.humidity;
    wind.textContent = data.current.wind_kph;
    uv.textContent = data.current.uv;
    precipitation.textContent = data.current.precip_mm;
    feelsLike.textContent = 'feels like ' + data.current.feelslike_c;

    const weatherDescription = description.textContent.toLowerCase()

    weatherIcon(weatherDescription);
}

async function getWeatherByCoords(lat, lon) {
    const response = await fetch(
        `${BASE_URL}?key=${API_KEY}&q=${lat},${lon}&lang=en`
    );

    const data = await response.json();
    displayWeather(data);

    // Сохраняем в localStorage для будущих посещений
    localStorage.setItem('lastCity', data.location.name);
}

function getUserLocation() {
    return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                });
            },
            () => {
                // Если геолокация не сработала - используем Москву по умолчанию
                console.log('Геолокация не сработала, используем Москву');
                resolve({ lat: 55.7558, lon: 37.6173 });
            }
        );
    });
}

async function initWeatherApp() {
    // 1. Проверяем localStorage - был ли сохранен город ранее
    const savedCity = localStorage.getItem('lastCity');

    if (savedCity) {
        // Если есть сохраненный город - используем его
        console.log('Используем сохраненный город:', savedCity);
        await getWeather(savedCity);
    } else {
        // 2. Пробуем получить местоположение
        console.log('Пробуем определить местоположение...');
        const coords = await getUserLocation();
        await getWeatherByCoords(coords.lat, coords.lon);
    }
}

let cityInput = document.querySelector('.header__search');

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        getWeather(cityInput.value.trim());
    }
});

initWeatherApp();