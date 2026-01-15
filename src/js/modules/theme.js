// Переключение светлой/темной темы
function initTheme() {
    const themeSwitch = document.querySelector('.theme-switch__checkbox');

    // Проверяем сохраненную тему
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeSwitch) themeSwitch.checked = true;
    } else {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    }

    // Вешаем обработчик на переключатель
    if (themeSwitch) {
        themeSwitch.addEventListener('change', function() {
            if (this.checked) {
                // Включаем светлую тему
                document.body.classList.remove('light-theme');
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                // Включаем темную тему

                document.body.classList.remove('dark-theme');
                document.body.classList.add('light-theme');
                localStorage.setItem('theme', 'light');
            }
        });
    }
}

export { initTheme };