/* ==========================================================================
   NUFA - menu.js
   Menu hambúrguer: abre/fecha, fecha ao clicar em um link, ao apertar Esc
   ou ao clicar fora.
   ========================================================================== */

(() => {
    "use strict";

    const btnMenu = document.getElementById("btn-menu");
    const navMenu = document.getElementById("nav-menu");
    if (!btnMenu || !navMenu) return;

    const DESKTOP_MIN_WIDTH = 1101; // o CSS mostra o menu completo a partir daqui

    function abrirMenu() {
        navMenu.classList.add("active");
        btnMenu.setAttribute("aria-expanded", "true");
        btnMenu.setAttribute("aria-label", "Fechar menu");
    }

    function fecharMenu() {
        navMenu.classList.remove("active");
        btnMenu.setAttribute("aria-expanded", "false");
        btnMenu.setAttribute("aria-label", "Abrir menu");
    }

    btnMenu.addEventListener("click", () => {
        const estaAberto = navMenu.classList.contains("active");
        estaAberto ? fecharMenu() : abrirMenu();
    });

    // Fecha ao escolher uma seção
    navMenu.addEventListener("click", (evento) => {
        if (evento.target.closest("a")) fecharMenu();
    });

    // Fecha com a tecla Esc e devolve o foco ao botão
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && navMenu.classList.contains("active")) {
            fecharMenu();
            btnMenu.focus();
        }
    });

    // Fecha ao clicar fora do cabeçalho
    document.addEventListener("click", (evento) => {
        if (!navMenu.classList.contains("active")) return;
        if (!evento.target.closest(".header")) fecharMenu();
    });

    // Se a tela aumentar, garante o estado "fechado" do menu móvel
    window.addEventListener("resize", () => {
        if (window.innerWidth >= DESKTOP_MIN_WIDTH) fecharMenu();
    });
})();