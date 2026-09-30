/* ==========================================================================
   NUFA - preces.js
   Mural de Preces: monta a mensagem e abre o WhatsApp do Núcleo.
   A pessoa confirma o envio dentro do próprio WhatsApp.
   ========================================================================== */

(() => {
    "use strict";

    const config = window.NUFA_CONFIG;
    const form = document.getElementById("form-prece");
    const campoNome = document.getElementById("nome-prece");
    const campoMotivo = document.getElementById("motivo-prece");
    const status = document.getElementById("prece-status");
    if (!config || !form || !campoNome || !campoMotivo || !status) return;

    const NOME_MIN_LETRAS = 3;

    function mostrarStatus(texto, tipo) {
        status.textContent = texto;
        status.classList.remove("ok", "erro");
        if (tipo) status.classList.add(tipo);
    }

    form.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = campoNome.value.trim();
        const motivo = campoMotivo.value;

        if (nome.length < NOME_MIN_LETRAS) {
            mostrarStatus("Por favor, informe o nome completo.", "erro");
            campoNome.focus();
            return;
        }

        if (!config.whatsapp) {
            mostrarStatus(
                `No momento não conseguimos abrir o WhatsApp. Envie o pedido para ${config.email}.`,
                "erro"
            );
            return;
        }

        const mensagem =
            "Olá! Gostaria de incluir um pedido de prece no Mural de Preces.\n\n" +
            `Nome: ${nome}\n` +
            `Motivo: ${motivo}`;

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`;

        window.open(url, "_blank", "noopener");

        mostrarStatus(
            "Abrimos o WhatsApp com a sua mensagem. Toque em enviar para concluir o pedido. Muita luz!",
            "ok"
        );
        form.reset();
    });

    // Limpa o aviso de erro assim que a pessoa volta a digitar
    campoNome.addEventListener("input", () => {
        if (status.classList.contains("erro")) mostrarStatus("", null);
    });
})();