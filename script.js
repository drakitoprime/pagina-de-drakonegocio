const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

//Al hacer clic, activamos el menu y la animacion del icon
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Opcional: cerrar el menu cuando se hace click en un enlace
document.querySelectorAll(".nav-link").forEach(n =>
    n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
