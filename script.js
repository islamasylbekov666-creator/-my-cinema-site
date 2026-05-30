// Ждем, пока загрузится вся HTML-страница
document.addEventListener('DOMContentLoaded', () => {
    
    // Находим все кнопки навигации
    const buttons = document.querySelectorAll('.nav-btn');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Получаем id секции из атрибута data-target
            const targetId = this.getAttribute('data-target');
            // Находим нужную секцию
            const targetSection = document.getElementById(targetId);
            
            // Если секция найдена — плавно скроллим к ней
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});