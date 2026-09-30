/* ==========================================================================
   NUFA - config.js
   Dados do site em um único lugar. Para mudar telefone, PIX ou valores,
   edite apenas este arquivo.
   ========================================================================== */

window.NUFA_CONFIG = Object.freeze({
    // WhatsApp do Núcleo: código do país (55) + DDD + número, só dígitos.
    // Deixe "" (vazio) para esconder todos os botões de WhatsApp.
    whatsapp: "5511942914432",

    // Mensagem que já vem escrita quando a pessoa abre o WhatsApp pelo site
    mensagemWhatsApp: "Olá! Vim pelo site do Núcleo Fraternidade Aglaezinha.",

    email: "fraternidadeaglaezinha@gmail.com",

    pix: {
        // CNPJ do Núcleo, só dígitos (é o que o aplicativo do banco espera)
        chave: "01771291000184",
        // Centavos que identificam o tipo de pagamento (doação = R$ 0,03)
        centavosDoacao: 0.03
    },

    cesta: {
        // Custo de 1 cesta básica. CONFIRME este valor com o Núcleo.
        custo: 65
    }
});