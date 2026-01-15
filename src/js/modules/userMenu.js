// Появление меню профиля

function userMenu() {
    const arrowButton = document.querySelector(".arrow");
    const header = document.querySelector(".header");

    // Создаем меню сразу, но скрываем его
    const menuCard = document.createElement("div");
    menuCard.className = "menu__card";
    menuCard.style.display = 'none';
    menuCard.innerHTML = `
        <ul class="menu__list">
            <li class="menu__item">
                <a href="#" class="menu__link">Profile</a>
            </li>
            <li class="menu__item">
                <a href="#" class="menu__link">Setting</a>
            </li>
            <li class="menu__item">
                <a href="#" class="menu__link">Logout</a>
            </li>
        </ul>
    `;

    // Добавляем меню в DOM
    header.insertAdjacentElement("afterend", menuCard);

    arrowButton.addEventListener("click", function (event) {
        event.stopPropagation()
        menuCard.style.display = menuCard.style.display === 'none' ? 'block' : 'none';
    })

    // Закрытие меню
    document.addEventListener('click', function(event) {
        if (!menuCard.contains(event.target) && event.target !== arrowButton) {
            menuCard.style.display = 'none';
        }
    });

}

export {userMenu};