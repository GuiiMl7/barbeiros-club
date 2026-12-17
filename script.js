

/* ==============================
   NÚMERO DO WHATSAPP (fictício)
   Para trocar, mude só a linha abaixo: 55 + DDD + número
============================== */

const WHATSAPP = "5500000000000";

// Os links com data-whatsapp ganham o endereço pronto
document.querySelectorAll("[data-whatsapp]").forEach(link => {
    const texto = link.dataset.whatsapp;
    const mensagem = texto ? `?text=${encodeURIComponent(texto)}` : "";

    link.href = `https://wa.me/${WHATSAPP}${mensagem}`;
});

// Mostra o número formatado na seção de contato
const numeroNaTela = document.getElementById("numeroWhatsapp");

if (numeroNaTela) {
    const ddd = WHATSAPP.slice(2, 4);
    const numero = WHATSAPP.slice(4);

    numeroNaTela.textContent = `(${ddd}) ${numero.slice(0, 5)}-${numero.slice(5)}`;
}


/* ==============================
   MENU DE NAVEGAÇÃO
============================== */

const botaoMenu = document.getElementById("botaoMenu");
const menuOpcoes = document.getElementById("menuOpcoes");

// Fecha o menu
function fecharMenu() {
    if (!menuOpcoes || !botaoMenu) return;

    menuOpcoes.classList.remove("ativo");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
}

// Abre e fecha o menu
if (botaoMenu && menuOpcoes) {

    botaoMenu.addEventListener("click", () => {
        const aberto = menuOpcoes.classList.toggle("ativo");

        botaoMenu.setAttribute("aria-expanded", aberto);
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    // Fecha ao clicar em uma opção
    menuOpcoes.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    // Fecha ao clicar fora
    document.addEventListener("click", evento => {
        const clicouNoMenu = menuOpcoes.contains(evento.target);
        const clicouNoBotao = botaoMenu.contains(evento.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            fecharMenu();
        }
    });
}


/* ==============================
   GALERIA DE IMAGENS
============================== */

const itensGaleria = document.querySelectorAll(".galeria-item");
const lightbox = document.getElementById("lightbox");
const imagemAmpliada = document.getElementById("imagemAmpliada");
const fecharLightbox = document.getElementById("fecharLightbox");

let itemAberto = null; // guarda qual foto abriu, para devolver o foco

function fecharImagem() {
    if (!lightbox || !lightbox.classList.contains("ativo")) return;

    lightbox.classList.remove("ativo");
    if (itemAberto) itemAberto.focus();
}

if (lightbox && imagemAmpliada && fecharLightbox) {

    itensGaleria.forEach(item => {
        const imagem = item.querySelector("img");

        // Faz o cartão se comportar como botão
        item.tabIndex = 0;
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", `Ampliar foto: ${imagem.alt}`);

        const abrir = () => {
            imagemAmpliada.src = imagem.src;
            imagemAmpliada.alt = imagem.alt;
            itemAberto = item;

            lightbox.classList.add("ativo");
            fecharLightbox.focus();
        };

        item.addEventListener("click", abrir);

        item.addEventListener("keydown", evento => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault(); // espaço não rola a página
                abrir();
            }
        });
    });

    // Fecha pelo botão
    fecharLightbox.addEventListener("click", fecharImagem);

    // Fecha ao clicar fora da imagem
    lightbox.addEventListener("click", evento => {
        if (evento.target === lightbox) fecharImagem();
    });
}


/* ==============================
   CALENDÁRIO PERSONALIZADO
============================== */

const campoData = document.getElementById("dataAgendamento");

if (campoData && typeof flatpickr !== "undefined") {
    flatpickr(campoData, {
        dateFormat: "d/m/Y",
        minDate: "today",
        locale: "pt",
        disable: [data => data.getDay() === 0], // fecha aos domingos
        disableMobile: true,
        allowInput: false
    });
}


/* ==============================
   TECLA ESCAPE
============================== */

document.addEventListener("keydown", evento => {

    // Com a foto aberta, o Tab fica no botão de fechar
    if (evento.key === "Tab" && lightbox?.classList.contains("ativo")) {
        evento.preventDefault();
        fecharLightbox.focus();
    }

    if (evento.key === "Escape") {
        // Devolve o foco ao botão do menu
        if (menuOpcoes?.classList.contains("ativo")) botaoMenu.focus();

        fecharMenu();
        fecharImagem();
    }

});


/* ==============================
   AGENDAMENTO PELO WHATSAPP
============================== */

const HORARIOS = {
    semana: { abre: "07:30", fecha: "19:00" },
    sabado: { abre: "08:30", fecha: "17:30" }
};

const formAgendamento = document.getElementById("formAgendamento");
const mensagem = document.getElementById("mensagemAgendamento");

// Mostra um aviso. Se receber um campo, é erro e o foco vai para ele
function avisar(texto, campo) {
    mensagem.textContent = texto;
    mensagem.classList.toggle("erro", Boolean(campo));
    if (campo) campo.focus();
}

if (formAgendamento && mensagem && campoData) {

    // Limpa o aviso quando a pessoa corrige algo
    formAgendamento.addEventListener("input", () => avisar(""));

    formAgendamento.addEventListener("submit", evento => {
        evento.preventDefault(); // não recarrega a página

        const nome = document.getElementById("nomeCliente");
        const servico = document.getElementById("servicoEscolhido");
        const horario = document.getElementById("horarioAgendamento");

        if (!nome.value.trim()) return avisar("Digite seu nome.", nome);
        if (!servico.value) return avisar("Escolha um serviço.", servico);
        if (!campoData.value) return avisar("Escolha a data.", campoData);
        if (!horario.value) return avisar("Escolha o horário.", horario);

        const [dia, mes, ano] = campoData.value.split("/").map(Number);
        const [hora, minuto] = horario.value.split(":").map(Number);
        const quando = new Date(ano, mes - 1, dia, hora, minuto);

        if (quando.getDay() === 0) return avisar("Não abrimos aos domingos.", campoData);

        const { abre, fecha } = quando.getDay() === 6 ? HORARIOS.sabado : HORARIOS.semana;

        if (horario.value < abre || horario.value > fecha) {
            return avisar(`Nesse dia, escolha um horário entre ${abre} e ${fecha}.`, horario);
        }

        if (quando <= new Date()) return avisar("Esse horário já passou.", horario);

        const texto = [
            "Olá! Quero solicitar um agendamento.",
            `Nome: ${nome.value.trim()}`,
            `Serviço: ${servico.value}`,
            `Data: ${campoData.value}`,
            `Horário: ${horario.value}`
        ].join("\n");

        window.open(
            `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`,
            "_blank",
            "noopener"
        );

        avisar("Envie a mensagem no WhatsApp. O horário só vale após a confirmação.");
    });
}
