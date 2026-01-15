import { showWeather } from "./weather.js";
import { getFromStorage } from "../core/utils.js";

// Переключение между градусами Цельсия и Фаренгейта
function initTemperatureSwitch() {
    const tempSwitch = document.querySelector('.temp-switch__input');
    let isCelsius = true;

    // Проверяем сохраненные настройки
    const savedUnit = getFromStorage('temperatureUnit');
    if (savedUnit === 'fahrenheit') {
        isCelsius = false;
        if (tempSwitch) tempSwitch.checked = true;
    }

    // Вешаем обработчик
    if (tempSwitch) {
        tempSwitch.addEventListener('change', function() {
            isCelsius = !this.checked;
            localStorage.setItem('temperatureUnit', isCelsius ? 'celsius' : 'fahrenheit');

            // Получение данных для перерисовки температуры

            const lastWeatherData = getFromStorage('lastWeatherData');
            if (lastWeatherData) {
                try {
                    const data = JSON.parse(lastWeatherData);
                    showWeather(data);

                } catch (error) {
                    console.log('Ошибка при парсинге сохраненных данных:', error);
                }
            }

            console.log('Переключили на:', isCelsius ? '°C' : '°F');
        });
    }
}

export { initTemperatureSwitch };