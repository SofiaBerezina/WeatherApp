import { getWeather } from './weather.js';

// Инициализация поиска
function initSearch() {
    const searchInput = document.querySelector('.header__search');

    if (searchInput) {
        // Поиск при нажатии Enter
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                const city = this.value.trim();
                if (city) {
                    getWeather(city);
                    this.value = ''; // Очищаем поле
                }
            }
        });
    }
}

export { initSearch };