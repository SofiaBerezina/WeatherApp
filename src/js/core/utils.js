// 1. Форматирование даты
export function formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('en', { month: 'long' });
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day} ${month} ${hours}:${minutes}`;
}

// 2. Получение иконки
export function getWeatherIcon(description) {
    const desc = description.toLowerCase();

    if (desc.includes('snow')) return 'src/media/clouds-snow.png';
    if (desc.includes('sun') || desc.includes('clear')) return 'src/media/sun.png';
    if (desc.includes('rain')) return 'src/media/sun-clouds-rain.png';
    if (desc.includes('thunder')) return 'src/media/lightning.png';
    if (desc.includes('cloud')) return 'src/media/clouds.png';

    return 'src/media/clouds.png';
}

// 3. Сохранение в localStorage
export function saveToStorage(key, value) {
    localStorage.setItem(key, value);
}

export function getFromStorage(key) {
    return localStorage.getItem(key);
}