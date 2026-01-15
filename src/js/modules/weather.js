import { API_KEY, BASE_URL } from '../core/config.js';
import { formatDate, getFromStorage, getWeatherIcon, saveToStorage } from '../core/utils.js';

// Получить погоду для города
export async function getWeather(city) {
    try {
        const response = await fetch(
            `${BASE_URL}/current.json?key=${API_KEY}&q=${city}&lang=en`
        );

        // Проверяем статус ответа
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.log('Ошибка API:', errorData.error?.message || response.statusText);
            return null;
        }
        const data = await response.json();
        showWeather(data);
        saveToStorage('lastWeatherData', JSON.stringify(data));

        return data;
    } catch (error) {
        console.log('Ошибка:', error);
        return null;
    }
}

// Получить погоду по координатам
export async function getWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `${BASE_URL}/current.json?key=${API_KEY}&q=${lat},${lon}&lang=en`
        );
        const data = await response.json();
        showWeather(data);
        return data;
    } catch (error) {
        console.log('Ошибка:', error);
        return null;
    }
}

// Показать погоду на странице
export function showWeather(data) {
    if (!data) return;

    const currentUnit = getFromStorage('temperatureUnit') || 'celsius';
    const isCelsius = currentUnit === 'celsius';

    // Рассчитываем температуру в нужных единицах
    let tempValue = Math.round(data.current.temp_c);
    let feelsValue = Math.round(data.current.feelslike_c);

    if (!isCelsius) {
        tempValue = data.current.temp_f;
        feelsValue = data.current.feelslike_f;
    }

    const unitSymbol = isCelsius ? '°C' : '°F';

    // Обновляем основные данные
    document.querySelector('.weather__city').textContent = data.location.name;
    document.querySelector('.weather__country').textContent = data.location.country;
    document.querySelector('.weather__date').textContent = formatDate(data.location.localtime);
    document.querySelector('.weather__temp').textContent = `${tempValue}${unitSymbol}`;
    document.querySelector('.weather__status').textContent = data.current.condition.text;
    document.querySelector('.weather__feels').textContent = `Feels like ${feelsValue}${unitSymbol}`;

    // Обновляем иконку
    const iconElement = document.querySelector('.weather--icon');
    iconElement.src = getWeatherIcon(data.current.condition.text);
    iconElement.alt = data.current.condition.text;

    // Обновляем дополнительные показатели
    document.querySelector('.humidity').textContent = `${data.current.humidity}`;
    document.querySelector('.wind-speed').textContent = `${data.current.wind_kph}`;
    document.querySelector('.uv-index').textContent = data.current.uv;
    document.querySelector('.precipitation').textContent = `${data.current.precip_mm}`;
}

// Получить местоположение пользователя
export function getUserLocation() {
    return new Promise((resolve) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                },
                () => {
                    // Если не получилось - используем Москву
                    resolve({ lat: 55.7558, lon: 37.6173 });
                }
            );
        } else {
            resolve({ lat: 55.7558, lon: 37.6173 });
        }
    });
}