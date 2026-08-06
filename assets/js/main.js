document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.querySelector('.mobile_menu_btn');
    const closeBtn = document.querySelector('.mobile_menu .close');
    const mobileMenu = document.querySelector('.mobile_menu');

    if (!openBtn || !closeBtn || !mobileMenu) {
        return;
    }

    openBtn.addEventListener('click', (e) => {
        e.preventDefault();

        document.body.classList.add('menu-open');
    });

    closeBtn.addEventListener('click', (e) => {
        e.preventDefault();

        document.body.classList.remove('menu-open');
    });
});