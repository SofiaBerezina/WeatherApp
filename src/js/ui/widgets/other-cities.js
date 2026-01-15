import {API_KEY, BASE_URL} from '../../core/config.js';
import {getFromStorage, getWeatherIcon, saveToStorage} from '../../core/utils.js';


// Города для отображения
const cities = ['Nuevo', 'Dubai', 'Washington', 'Canada'];

// Обновить погоду для всех городов
export async function updateOtherCities() {
    cities.forEach(city => {
        getCityWeather(city);
    });
}

// Получить погоду для одного города
async function getCityWeather(cityName) {
    try {
        const response = await fetch(
            `${BASE_URL}/current.json?key=${API_KEY}&q=${cityName}&lang=en`
        );
        const data = await response.json();
        showCityWeather(data, cityName);
    } catch (error) {
        console.log(`Ошибка для города ${cityName}:`, error);
    }
}

// Показать погоду города в карточке
export function showCityWeather(data, cityName) {
    // Ищем карточку города
    const cityCards = document.querySelectorAll('.city-card');

    cityCards.forEach(card => {
        const cityInCard = card.querySelector('.city-card__name').textContent;

        const unit = getFromStorage('temperatureUnit') || 'celsius';
        const isCelsius = unit === 'celsius';

        // Рассчитываем температуру в нужных единицах
        let tempValue = Math.round(data.current.temp_c);

        if (!isCelsius) {
            tempValue = data.current.temp_f;
        }

        const unitSymbol = isCelsius ? '°C' : '°F';

        // Если название совпадает (или частично)
        if (cityInCard.includes(cityName) || cityName.includes(cityInCard)) {
            // Обновляем температуру
            const tempElement = card.querySelector('.city-card__temp');
            if (tempElement) {
                tempElement.textContent = `${Math.round(tempValue)}${unitSymbol}`;
            }

            // Обновляем иконку
            const iconElement = card.querySelector('.weather-pic');
            if (iconElement) {
                iconElement.src = getWeatherIcon(data.current.condition.text);
                iconElement.alt = data.current.condition.text;
            }
        }
    });
}