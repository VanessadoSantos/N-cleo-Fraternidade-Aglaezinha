/* ==========================================================================
   NUFA - main.js
   Aplica os dados do config.js nos links da página.
   ========================================================================== */

(() => {
    "use strict";

    const config = window.NUFA_CONFIG;
    if (!config) return;

    // Todo link com o atributo data-whatsapp recebe o número configurado.
    // Se não houver número, o link é escondido em vez de ficar quebrado.
    const linksWhatsApp = document.querySelectorAll("[data-whatsapp]");

    linksWhatsApp.forEach((link) => {
        if (!config.whatsapp) {
            link.hidden = true;
            return;
        }

        const texto = encodeURIComponent(config.mensagemWhatsApp || "");
        link.href = `https://wa.me/${config.whatsapp}?text=${texto}`;
    });
})();