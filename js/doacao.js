/* ==========================================================================
   NUFA - doacao.js
   Copiar a chave PIX, calculadora de apoio e QR Code.
   Os valores vêm do config.js.
   ========================================================================== */

(() => {
    "use strict";

    const config = window.NUFA_CONFIG;
    if (!config) return;

    const formatarReal = (valor) =>
        new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);

    /* ---------- 1. Copiar a chave PIX ---------- */
    const btnCopiar = document.getElementById("btn-copiar");

    // Plano B para navegadores sem a API de área de transferência (ou sem HTTPS)
    function copiarComPlanoB(texto) {
        const campo = document.createElement("textarea");
        campo.value = texto;
        campo.setAttribute("readonly", "");
        campo.style.position = "absolute";
        campo.style.left = "-9999px";
        document.body.appendChild(campo);
        campo.select();

        let copiou = false;
        try {
            copiou = document.execCommand("copy");
        } catch (erro) {
            copiou = false;
        }

        document.body.removeChild(campo);
        return copiou;
    }

    async function copiarTexto(texto) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(texto);
                return true;
            } catch (erro) {
                return copiarComPlanoB(texto);
            }
        }
        return copiarComPlanoB(texto);
    }

    if (btnCopiar) {
        const textoOriginal = btnCopiar.innerHTML;
        let timer;

        btnCopiar.setAttribute("aria-live", "polite");

        btnCopiar.addEventListener("click", async () => {
            const copiou = await copiarTexto(config.pix.chave);

            btnCopiar.innerHTML = copiou
                ? '<i class="fa-solid fa-check" aria-hidden="true"></i> Copiado!'
                : "Não foi possível copiar. Selecione a chave acima.";
            btnCopiar.classList.toggle("copiado", copiou);

            clearTimeout(timer);
            timer = setTimeout(() => {
                btnCopiar.innerHTML = textoOriginal;
                btnCopiar.classList.remove("copiado");
            }, 2500);
        });
    }

    /* ---------- 2. Calculadora de apoio ---------- */
    const campoValor = document.getElementById("valor-doacao");
    const resultado = document.getElementById("resultado-conversao");

    function calcularImpacto() {
        if (!campoValor || !resultado) return;

        const valor = campoValor.valueAsNumber;
        const custo = config.cesta.custo;

        if (Number.isNaN(valor) || valor <= 0) {
            resultado.textContent = "Digite um valor para ver o impacto.";
            return;
        }

        let mensagem;

        if (valor < custo) {
            const percentual = Math.max(1, Math.round((valor / custo) * 100));
            mensagem = `Você ajuda com <strong>${percentual}% de uma cesta básica</strong>. Cada real conta!`;
        } else {
            const cestas = Math.floor(valor / custo);
            const sobra = Math.round((valor - cestas * custo) * 100) / 100;
            const rotulo = cestas === 1
                ? "1 cesta básica completa"
                : `${cestas} cestas básicas completas`;

            mensagem = `Isso se converte em <strong>${rotulo}</strong> para o amparo de famílias da região!`;

            if (sobra > 0) {
                mensagem += ` Os outros ${formatarReal(sobra)} já ajudam na próxima.`;
            }
        }

        const centavos = formatarReal(config.pix.centavosDoacao);
        mensagem += `<small>No PIX, some ${centavos} ao valor para identificarmos a doação.</small>`;

        resultado.innerHTML = mensagem;
    }

    if (campoValor) {
        campoValor.addEventListener("input", calcularImpacto);
        calcularImpacto();
    }

    /* ---------- 3. QR Code: se a imagem não existir, esconde o quadro ---------- */
    const qr = document.getElementById("qr-pix");
    const quadroQr = document.getElementById("pix-qr-box");

    if (qr && quadroQr) {
        const esconderQuadro = () => { quadroQr.hidden = true; };

        qr.addEventListener("error", esconderQuadro);

        // A imagem pode ter falhado antes do script rodar
        if (qr.complete && qr.naturalWidth === 0) esconderQuadro();
    }
})();