/* ==========================================================================
   NUFA - galeria.js
   Carrossel do Mural: setas, pontinhos e deslizar com o dedo ou o mouse.
   Mostra 3 cartazes por vez no computador e 1 no celular (mesmo limite
   de 768px usado no responsive.css).
   ========================================================================== */

(() => {
    "use strict";

    const track = document.getElementById("carouselTrack");
    const dotsContainer = document.getElementById("carouselDots");
    const btnPrev = document.getElementById("carousel-prev");
    const btnNext = document.getElementById("carousel-next");
    if (!track || !dotsContainer) return;

    const MOBILE_MAX_WIDTH = 768;
    const SWIPE_MIN_DISTANCE = 50; // pixels para contar como "deslizar"

    let currentIndex = 0;

    const getItems = () => Array.from(track.children);
    const getVisibleCount = () => (window.innerWidth <= MOBILE_MAX_WIDTH ? 1 : 3);
    const getMaxIndex = () => Math.max(getItems().length - getVisibleCount(), 0);
    const getGap = () => parseFloat(getComputedStyle(track).columnGap) || 0;

    function updateDots() {
        dotsContainer.querySelectorAll(".dot").forEach((dot, index) => {
            const ativo = index === currentIndex;
            dot.classList.toggle("active", ativo);
            dot.setAttribute("aria-current", ativo ? "true" : "false");
        });
    }

    function render() {
        const primeiro = getItems()[0];
        if (!primeiro) return;

        // Largura de um cartaz + o espaço entre eles (lido do CSS)
        const passo = primeiro.getBoundingClientRect().width + getGap();
        track.style.transform = `translateX(${-currentIndex * passo}px)`;
        updateDots();
    }

    function goTo(index) {
        currentIndex = Math.min(Math.max(index, 0), getMaxIndex());
        render();
    }

    // Move com "volta ao início" nas pontas
    function moveSlide(direction) {
        let next = currentIndex + direction;
        if (next > getMaxIndex()) next = 0;
        if (next < 0) next = getMaxIndex();
        goTo(next);
    }

    function setupDots() {
        dotsContainer.innerHTML = "";
        const total = getMaxIndex() + 1;

        for (let i = 0; i < total; i++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "dot";
            dot.setAttribute("aria-label", `Ir para o informativo ${i + 1}`);
            dot.addEventListener("click", () => goTo(i));
            dotsContainer.appendChild(dot);
        }
    }

    // Setas
    if (btnPrev) btnPrev.addEventListener("click", () => moveSlide(-1));
    if (btnNext) btnNext.addEventListener("click", () => moveSlide(1));

    // Deslizar com o dedo ou o mouse
    const wrapper = track.parentElement;
    let startX = null;

    wrapper.addEventListener("pointerdown", (evento) => {
        startX = evento.clientX;
    });

    wrapper.addEventListener("pointerup", (evento) => {
        if (startX === null) return;
        const distancia = evento.clientX - startX;
        startX = null;

        if (Math.abs(distancia) >= SWIPE_MIN_DISTANCE) {
            moveSlide(distancia < 0 ? 1 : -1);
        }
    });

    wrapper.addEventListener("pointercancel", () => {
        startX = null;
    });

    // Evita que o navegador "arraste" a imagem em vez do carrossel
    track.addEventListener("dragstart", (evento) => evento.preventDefault());

    // Recalcula ao redimensionar a janela (com pequena espera)
    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            setupDots();
            goTo(currentIndex);
        }, 150);
    });

    // Início
    setupDots();
    render();
    window.addEventListener("load", render);
})();