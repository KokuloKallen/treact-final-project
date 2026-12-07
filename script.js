function toggleMenu() {
    const isOpen = document.body.classList.toggle("menu--open");
    const menuButton = document.querySelector(".btn__menu");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", String(isOpen));
    }
}
