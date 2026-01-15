import { getWeather, getWeatherByCoords, getUserLocation } from './modules/weather.js';
import { updateOtherCities } from './ui/widgets/other-cities.js';
import { initSearch } from './modules/search.js';
import { initTheme } from './modules/theme.js';
import { initTemperatureSwitch } from './modules/units.js';
import { getFromStorage } from './core/utils.js';
import { userMenu } from "./modules/userMenu.js";

// Главная функция инициализации
async function initApp() {
    console.log('Запуск погодного приложения...');

    // 1. Инициализируем поиск
    initSearch();

    // 2. Инициализируем переключатель темы
    initTheme();

    // 3. Инициализируем переключатель температуры
    initTemperatureSwitch();

    userMenu();

    // 4. Загружаем погоду
    await loadWeather();

    // 5. Загружаем погоду для других городов
    await updateOtherCities();

    console.log('Приложение запущено!');
}

// Загрузка погоды
async function loadWeather() {
    // Проверяем, был ли сохранен город
    const savedCity = getFromStorage('lastCity');

    if (savedCity) {
        // Используем сохраненный город
        await getWeather(savedCity);
    } else {
        // Пробуем определить местоположение
        const coords = await getUserLocation();
        await getWeatherByCoords(coords.lat, coords.lon);
    }
}

// Запускаем приложение когда страница загрузится
document.addEventListener('DOMContentLoaded', initApp);