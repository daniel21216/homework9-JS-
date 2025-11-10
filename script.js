// Универсальная функция для работы с вкладками
function initTabs() {
    const tabTitles = document.querySelectorAll('.tabs-title');
    const tabContents = document.querySelectorAll('.tabs-content li');

    tabTitles.forEach(title => {
        title.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Убираем активный класс со всех заголовков
            tabTitles.forEach(t => t.classList.remove('active'));

            // Добавляем активный класс к выбранному заголовку
            this.classList.add('active');

            // Скрываем весь контент
            tabContents.forEach(content => content.classList.remove('active'));

            // Показываем контент для выбранной вкладки
            const activeContent = document.querySelector(`[data-content="${targetTab}"]`);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initTabs);
