/* ==============================
   WHATSAPP DEMONSTRATIVO
   Nada é enviado: a mensagem aparece numa janela para copiar
============================== */

const demoWhatsapp = document.getElementById("demoWhatsapp");
const demoTexto = document.getElementById("demoTexto");
const demoCopiar = document.getElementById("demoCopiar");
const demoFechar = document.getElementById("demoFechar");
const demoStatus = document.getElementById("demoStatus");

let botaoQueAbriu = null; // para devolver o foco ao fechar

function abrirDemo(texto, origem) {
    botaoQueAbriu = origem;
    demoTexto.value = texto;
    demoStatus.textContent = "";
    demoWhatsapp.showModal(); // prende o foco e já fecha com Esc
    demoCopiar.focus({ preventScroll: true }); // foca sem rolar a janela
    demoWhatsapp.scrollTop = 0; // abre sempre no topo
}

async function copiarMensagem() {
    try {
        await navigator.clipboard.writeText(demoTexto.value);
        demoStatus.textContent = "Mensagem copiada.";
    } catch {
        // Plano B: deixa o texto selecionado para copiar à mão
        demoTexto.focus();
        demoTexto.select();
        demoStatus.textContent = "Não foi possível copiar. O texto está selecionado: use Ctrl+C ou toque em Copiar.";
    }
}

if (demoWhatsapp) {
    demoCopiar.addEventListener("click", copiarMensagem);
    demoFechar.addEventListener("click", () => demoWhatsapp.close());

    // Fora da janela: só fecha se o toque ou clique começou e terminou no fundo
    let comecouFora = false;
    let terminouFora = false;

    demoWhatsapp.addEventListener("pointerdown", evento => {
        comecouFora = evento.target === demoWhatsapp;
        terminouFora = false;
    });

    demoWhatsapp.addEventListener("pointerup", evento => {
        terminouFora = evento.target === demoWhatsapp;
    });

    // Fecha só no "click", para o toque não atingir o botão que está atrás
    demoWhatsapp.addEventListener("click", () => {
        if (comecouFora && terminouFora) demoWhatsapp.close();
        comecouFora = terminouFora = false;
    });

    demoWhatsapp.addEventListener("close", () => botaoQueAbriu?.focus());

    // Planos, avaliação e rodapé: cada botão tem a sua mensagem
    document.querySelectorAll("[data-whatsapp]").forEach(botao => {
        botao.addEventListener("click", () => abrirDemo(botao.dataset.whatsapp, botao));
    });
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

const ampliadaAnterior = document.getElementById("ampliadaAnterior");
const ampliadaProxima = document.getElementById("ampliadaProxima");
const legendaFoto = document.getElementById("legendaFoto");

let itemAberto = null; // guarda qual foto abriu, para devolver o foco
let fotoAmpliada = 0;  // foto que está na tela ampliada

// direcao: 1 veio da direita, -1 veio da esquerda, 0 acabou de abrir
function mostrarFoto(indice, direcao = 0) {
    if (indice < 0 || indice >= itensGaleria.length) return;
    fotoAmpliada = indice;

    const item = itensGaleria[indice];
    const imagem = item.querySelector("img");

    imagemAmpliada.src = imagem.src;
    imagemAmpliada.alt = imagem.alt;
    // formato da foto, para a moldura não cortar nada
    imagemAmpliada.style.setProperty("--formato", imagem.getAttribute("width") / imagem.getAttribute("height"));

    legendaFoto.textContent = `${item.querySelector("h3").textContent.trim()} · ${indice + 1} de ${itensGaleria.length}`;
    ampliadaAnterior.setAttribute("aria-disabled", indice === 0);
    ampliadaProxima.setAttribute("aria-disabled", indice === itensGaleria.length - 1);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        imagemAmpliada.animate(
            [{ opacity: 0, transform: `translateX(${direcao * 40}px)` }, { opacity: 1, transform: "none" }],
            { duration: 300, easing: "ease-out" }
        );
    }
}

function fecharImagem() {
    if (!lightbox || !lightbox.classList.contains("ativo")) return;

    lightbox.classList.remove("ativo");

    // O carrossel acompanha a última foto vista
    itemAberto = itensGaleria[fotoAmpliada];
    sincronizarCarrossel(fotoAmpliada);
    itemAberto.focus({ preventScroll: true }); // não rola a página
}

// Leva o carrossel à foto na hora, sem animação
function sincronizarCarrossel(indice) {
    if (!trilho || !botaoAnterior || !botaoProxima || !contadorFotos) return;

    const animados = trilho.querySelectorAll(".galeria-item, .galeria-item img");
    animados.forEach(elemento => { elemento.style.transition = "none"; });

    clearTimeout(esperaRolagem); // descarta ajuste pendente de uma rolagem anterior
    marcarDestaque(indice);      // destaque, contador e setas
    irPara(indice, false);       // posição e destino das setas

    // Devolve as transições depois que a tela já foi desenhada
    requestAnimationFrame(() => requestAnimationFrame(() => {
        animados.forEach(elemento => { elemento.style.transition = ""; });
    }));
}

if (lightbox && imagemAmpliada && fecharLightbox) {

    itensGaleria.forEach((item, indice) => {
        const titulo = item.querySelector("h3").textContent.trim();

        // Faz o cartão se comportar como botão
        item.tabIndex = 0;
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", `Ampliar foto: ${titulo}`); // começa com o texto visível

        const abrir = () => {
            itemAberto = item;
            // carrega todas, para trocar sem piscar
            itensGaleria.forEach(outro => { outro.querySelector("img").loading = "eager"; });
            mostrarFoto(indice);

            lightbox.classList.add("ativo");
            fecharLightbox.focus();
        };

        // Clique numa foto lateral centraliza; na foto do meio, amplia
        item.addEventListener("click", evento => {
            if (evento.detail !== 0 && !item.classList.contains("destaque")) {
                irPara(indice);
                return;
            }
            abrir();
        });

        item.addEventListener("keydown", evento => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault(); // espaço não rola a página
                abrir();
            }
        });
    });

    // Fecha pelo botão
    fecharLightbox.addEventListener("click", fecharImagem);

    ampliadaAnterior.addEventListener("click", () => mostrarFoto(fotoAmpliada - 1, -1));
    ampliadaProxima.addEventListener("click", () => mostrarFoto(fotoAmpliada + 1, 1));

    // Arraste (dedo ou mouse) troca a foto
    let inicio = null;
    let arrastou = false;

    lightbox.addEventListener("pointerdown", evento => {
        arrastou = false;
        // segundo dedo (zoom) cancela o arraste
        inicio = evento.isPrimary ? { x: evento.clientX, y: evento.clientY } : null;
    });

    lightbox.addEventListener("pointerup", evento => {
        if (!inicio || !evento.isPrimary) return;

        const dx = evento.clientX - inicio.x;
        const dy = evento.clientY - inicio.y;
        inicio = null;
        arrastou = Math.hypot(dx, dy) > 10;

        const comZoom = window.visualViewport && window.visualViewport.scale > 1.05;

        if (!comZoom && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            const passo = dx < 0 ? 1 : -1;
            mostrarFoto(fotoAmpliada + passo, passo);
        }
    });

    lightbox.addEventListener("pointercancel", () => { inicio = null; });

    // Área da foto parada. offsetLeft/Top ignoram o translateX da animação
    // (a ampliada é "fixed" na tela toda, então vale a posição do clique)
    const dentroDaFoto = (x, y) =>
        x >= imagemAmpliada.offsetLeft &&
        x <= imagemAmpliada.offsetLeft + imagemAmpliada.offsetWidth &&
        y >= imagemAmpliada.offsetTop &&
        y <= imagemAmpliada.offsetTop + imagemAmpliada.offsetHeight;

    // Fecha ao clicar fora da foto (arrastar não fecha)
    lightbox.addEventListener("click", evento => {
        // botões e legenda não contam; a foto em movimento pode estar fora do lugar
        const noFundo = evento.target === lightbox || evento.target === imagemAmpliada;
        if (noFundo && !arrastou && !dentroDaFoto(evento.clientX, evento.clientY)) fecharImagem();
        arrastou = false;
    });
}


/* ==============================
   CARROSSEL DA GALERIA
   O navegador cuida do arraste com o dedo (scroll-snap);
   aqui ficam setas, destaque e o arraste com o mouse
============================== */

const trilho = document.querySelector(".galeria-container");
const botaoAnterior = document.getElementById("fotoAnterior");
const botaoProxima = document.getElementById("fotoProxima");
const contadorFotos = document.getElementById("contadorFotos");
const poucoMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

let fotoAtual = 0;   // foto no centro agora
let fotoDestino = 0; // para onde as setas estão indo
let esperaRolagem;

function posicaoDe(item) {
    return item.offsetLeft + item.offsetWidth / 2 - trilho.clientWidth / 2;
}

function marcarDestaque(indice) {
    fotoAtual = indice;
    itensGaleria.forEach((item, i) => item.classList.toggle("destaque", i === indice));

    const texto = `${indice + 1} de ${itensGaleria.length}`;
    if (contadorFotos.textContent !== texto) contadorFotos.textContent = texto;

    botaoAnterior.setAttribute("aria-disabled", indice === 0);
    botaoProxima.setAttribute("aria-disabled", indice === itensGaleria.length - 1);
}

function irPara(indice, suave = true) {
    fotoDestino = Math.max(0, Math.min(indice, itensGaleria.length - 1));

    trilho.scrollTo({
        left: posicaoDe(itensGaleria[fotoDestino]),
        behavior: suave && !poucoMovimento.matches ? "smooth" : "auto"
    });
}

if (trilho && botaoAnterior && botaoProxima && contadorFotos) {
    botaoAnterior.addEventListener("click", () => irPara(fotoDestino - 1));
    botaoProxima.addEventListener("click", () => irPara(fotoDestino + 1));

    // Ao rolar ou arrastar, destaca a foto mais perto do centro
    trilho.addEventListener("scroll", () => {
        let maisPerto = 0;
        let menor = Infinity;

        itensGaleria.forEach((item, i) => {
            const distancia = Math.abs(posicaoDe(item) - trilho.scrollLeft);
            if (distancia < menor) {
                menor = distancia;
                maisPerto = i;
            }
        });

        marcarDestaque(maisPerto);

        clearTimeout(esperaRolagem);
        esperaRolagem = setTimeout(() => { fotoDestino = fotoAtual; }, 150);
    }, { passive: true });

    // Teclado: foco centraliza a foto e as setas trocam
    itensGaleria.forEach((item, i) => {
        item.addEventListener("focus", () => {
            if (item.matches(":focus-visible")) irPara(i);
        });
    });

    trilho.addEventListener("keydown", evento => {
        const passo = { ArrowLeft: -1, ArrowRight: 1 }[evento.key];
        if (!passo) return;

        evento.preventDefault();
        const indice = Math.max(0, Math.min(fotoDestino + passo, itensGaleria.length - 1));
        itensGaleria[indice].focus({ preventScroll: true });
        irPara(indice);
    });

    // Girou o celular ou mudou a janela: mantém a mesma foto no centro
    window.addEventListener("resize", () => irPara(fotoAtual, false));

    marcarDestaque(0);
    irPara(0, false);
}

/* ---------- Arraste com o mouse (toque e caneta seguem nativos) ---------- */
if (trilho && botaoAnterior && botaoProxima && contadorFotos) {
    const LIMIAR = 6; // pixels: até aqui é clique, depois é arraste
    let arraste = null;          // gesto em andamento
    let suprimirClique = false;  // o clique que sobra de um arraste não vale
    let esperaEncaixe;

    // Religa o scroll-snap só depois que a rolagem parar, para não dar salto
    const religarEncaixe = () => {
        clearTimeout(esperaEncaixe);
        esperaEncaixe = setTimeout(() => trilho.classList.remove("centralizando"), 150);
    };

    function finalizarArraste() {
        if (!arraste) return;
        const { id, movendo } = arraste;
        arraste = null;
        if (!movendo) return; // foi só um clique

        if (trilho.hasPointerCapture(id)) trilho.releasePointerCapture(id);
        trilho.classList.replace("arrastando", "centralizando");

        const distancia = item => Math.abs(posicaoDe(item) - trilho.scrollLeft);
        let maisPerto = 0;
        itensGaleria.forEach((item, i) => {
            if (distancia(item) < distancia(itensGaleria[maisPerto])) maisPerto = i;
        });
        marcarDestaque(maisPerto);
        irPara(maisPerto);
        religarEncaixe(); // vale também quando já está no lugar
    }

    trilho.addEventListener("pointerdown", evento => {
        suprimirClique = false; // gesto novo, clique novo
        if (evento.pointerType !== "mouse" || evento.button !== 0) return;
        arraste = { id: evento.pointerId, x: evento.clientX, movendo: false };
    });

    window.addEventListener("pointermove", evento => {
        if (!arraste || evento.pointerId !== arraste.id) return;
        if (!(evento.buttons & 1)) return finalizarArraste(); // soltou sem avisar

        if (!arraste.movendo) {
            if (Math.abs(evento.clientX - arraste.x) <= LIMIAR) return;

            // Lê a rolagem agora, pois podia estar centralizando.
            // O x continua o do clique: arraste rápido não perde distância
            arraste.movendo = true;
            arraste.rolagem = trilho.scrollLeft;
            suprimirClique = true;
            trilho.setPointerCapture(arraste.id);
            trilho.classList.remove("centralizando");
            trilho.classList.add("arrastando");
        }

        trilho.scrollLeft = arraste.rolagem - (evento.clientX - arraste.x);
    });

    const encerrarPonteiro = evento => {
        if (arraste && evento.pointerId === arraste.id) finalizarArraste();
    };
    window.addEventListener("pointerup", encerrarPonteiro);
    window.addEventListener("pointercancel", encerrarPonteiro);
    trilho.addEventListener("lostpointercapture", encerrarPonteiro);
    window.addEventListener("blur", finalizarArraste);
    window.addEventListener("resize", finalizarArraste);
    trilho.addEventListener("contextmenu", finalizarArraste);
    document.addEventListener("keydown", finalizarArraste, true);
    botaoAnterior.addEventListener("pointerdown", finalizarArraste);
    botaoProxima.addEventListener("pointerdown", finalizarArraste);

    // Fase de captura: barra o clique antes de chegar na foto. detail 0 = teclado
    trilho.addEventListener("click", evento => {
        if (!suprimirClique || evento.detail === 0) return;
        evento.preventDefault();
        evento.stopPropagation();
        suprimirClique = false;
    }, true);

    trilho.addEventListener("dragstart", evento => evento.preventDefault()); // sem imagem fantasma
    trilho.addEventListener("scroll", () => {
        if (trilho.classList.contains("centralizando")) religarEncaixe();
    }, { passive: true });
}


/* ==============================
   SERVIÇOS, BARBEIROS E HORÁRIOS (fictícios)
   Para mudar nomes, dias ou horários, edite só este bloco
   Dias: 0 = domingo, 1 = segunda ... 6 = sábado
============================== */

const BARBEIROS = {
    carlos: { nome: "Carlos", dias: [1, 2, 3, 4, 5] },
    rafael: { nome: "Rafael", dias: [2, 3, 4, 5, 6] },
    diego: { nome: "Diego", dias: [1, 3, 5, 6] }
};

const HORARIOS = {
    semana: { abre: "07:30", fecha: "19:00" },
    sabado: { abre: "08:30", fecha: "17:30" }
};

const SERVICOS = {
    corte: { nome: "Corte de cabelo", preco: "R$ 45,00", icone: "fa-scissors" },
    barba: { nome: "Barba", preco: "R$ 25,00", icone: "fa-user" },
    combo: { nome: "Corte + Barba", preco: "R$ 70,00", icone: "fa-crown" }
};

const INTERVALO = 30; // minutos entre um horário e outro

let barbeiroAtual = null; // guarda o barbeiro escolhido no formulário
let servicoAtual = null; // guarda o serviço escolhido

// Diz se a data pode ser escolhida no calendário
function atendeNoDia(data) {
    if (!barbeiroAtual) return false;
    return BARBEIROS[barbeiroAtual].dias.includes(data.getDay());
}


/* ==============================
   CALENDÁRIO PERSONALIZADO
============================== */

let campoData = document.getElementById("dataAgendamento"); // "let": o reserva troca o campo
let calendario = null;   // Flatpickr; fica null no calendário reserva
let avisoData = null;    // orientação do calendário reserva
let rolouParaCalendario = false;

function iniciarFlatpickr() {
    // Sem a biblioteca ou a tradução (abriria em inglês), usa o reserva
    if (typeof flatpickr !== "function" || !flatpickr.l10ns?.pt) return false;

    try {
        const criado = flatpickr(campoData, {
            dateFormat: "d/m/Y",
            minDate: "today",
            locale: "pt",
            disable: [data => !atendeNoDia(data)], // só os dias do barbeiro
            disableMobile: true,
            allowInput: false,
            // Tela baixa: se o calendário não couber na vista, rola a página até ele
            onOpen: (datas, texto, instancia) => {
                // espera um quadro: o Flatpickr só posiciona depois do onOpen
                requestAnimationFrame(() => {
                    // offsetTop ignora a animação de abertura, que desloca o calendário
                    const caixa = instancia.calendarContainer;
                    const topo = caixa.offsetTop - window.scrollY;
                    const altura = caixa.offsetHeight;

                    if (topo >= 0 && topo + altura <= window.innerHeight) return;

                    const margem = Math.max(0, (window.innerHeight - altura) / 2);
                    window.scrollBy({ top: topo - margem, behavior: "instant" });
                    rolouParaCalendario = true;
                });
            },
            // Se a rolagem escondeu o campo, traz ele de volta ao fechar
            onClose: () => {
                if (!rolouParaCalendario) return;
                rolouParaCalendario = false;

                const campo = campoData.getBoundingClientRect();
                const topo = document.querySelector("header").getBoundingClientRect().bottom;

                if (campo.top < topo || campo.bottom > window.innerHeight) {
                    campoData.scrollIntoView({ block: "center", behavior: "instant" });
                }
            },
            onChange: () => {
                mostrarHorarios();
                atualizarResumo();
            }
        });

        // A biblioteca engole o próprio erro e devolve uma lista vazia
        if (!criado?.calendarContainer) return false;
        calendario = criado;

        // Sem o CSS dela, o calendário aparece solto no fim da página
        return getComputedStyle(criado.calendarContainer).position === "absolute";
    } catch (erro) {
        console.warn("Flatpickr falhou:", erro);
        return false;
    }
}

/* ---------- Datas (valem para os dois calendários) ---------- */
function paraISO(data) {
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return `${data.getFullYear()}-${mes}-${dia}`; // hora local, sem UTC
}

// Aceita DD/MM/AAAA (Flatpickr) e AAAA-MM-DD (nativo). Devolve null se não existir
function lerData() {
    const br = campoData.value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    const iso = campoData.value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!br && !iso) return null;

    const [dia, mes, ano] = (br ? br.slice(1) : iso.slice(1).reverse()).map(Number);
    if (ano < 1000) return null; // ano ainda sendo digitado

    const data = new Date(ano, mes - 1, dia);
    const existe = data.getMonth() === mes - 1 && data.getDate() === dia;
    return existe ? data : null;
}

function problemaNaData(data) {
    if (!data) return "Escolha uma data válida.";

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (data < hoje) return "Essa data já passou. Escolha outra.";
    if (data.getDay() === 0) return "Não atendemos aos domingos. Escolha outra data.";
    if (barbeiroAtual && !atendeNoDia(data)) {
        return `${BARBEIROS[barbeiroAtual].nome} não atende nesse dia. Escolha outra data.`;
    }
    return "";
}

function dataEscolhida() {
    const data = lerData();
    return data && !problemaNaData(data) ? data : null;
}

function textoData() { // sempre DD/MM/AAAA
    const data = dataEscolhida();
    return data ? paraISO(data).split("-").reverse().join("/") : "";
}

/* ---------- Calendário reserva (nativo do navegador) ---------- */
function usarCalendarioNativo() {
    try { calendario?.destroy(); } catch { /* instância incompleta */ }
    calendario = null;
    document.querySelectorAll(".flatpickr-calendar").forEach(sobra => sobra.remove());

    // Campo novo: não herda eventos, classes nem "readonly" do Flatpickr
    const novo = document.createElement("input");
    novo.type = "date";
    novo.id = "dataAgendamento";
    novo.required = true;
    novo.disabled = true; // libera quando escolher o barbeiro
    novo.min = paraISO(new Date());
    novo.setAttribute("aria-describedby", "avisoData");
    campoData.replaceWith(novo);
    campoData = novo;

    avisoData = document.createElement("p");
    avisoData.id = "avisoData";
    avisoData.className = "campo-data-aviso";
    avisoData.textContent = "Calendário simples ativo. Escolha o barbeiro primeiro.";
    campoData.after(avisoData);

    // Quem digita passa por datas incompletas: só apaga ao sair do campo
    let digitando = false;
    campoData.addEventListener("pointerdown", () => { digitando = false; });
    campoData.addEventListener("keydown", evento => {
        if (/^(\d|ArrowUp|ArrowDown)$/.test(evento.key)) digitando = true;
    });
    campoData.addEventListener("focus", () => { campoData.min = paraISO(new Date()); });

    campoData.addEventListener("change", () => {
        const data = lerData();
        const problema = data ? problemaNaData(data) : "";
        if (problema) {
            if (!digitando) campoData.value = "";
            avisar(problema, campoData);
        }
        mostrarHorarios(); // limpa o horário anterior
        atualizarResumo();
    });

    campoData.addEventListener("blur", () => {
        if (campoData.value && !dataEscolhida()) {
            campoData.value = "";
            mostrarHorarios();
            atualizarResumo();
        }
    });
}

if (campoData && !iniciarFlatpickr()) usarCalendarioNativo();

/* ==============================
   TECLA ESCAPE
============================== */

document.addEventListener("keydown", evento => {

    // Com a foto aberta, o Tab fica no botão de fechar
    const ampliadaAberta = lightbox?.classList.contains("ativo");

    // O foco fica dentro da foto ampliada
    if (evento.key === "Tab" && ampliadaAberta) {
        evento.preventDefault();
        const botoes = [fecharLightbox, ampliadaAnterior, ampliadaProxima];
        const atual = botoes.indexOf(document.activeElement);
        const passo = evento.shiftKey ? -1 : 1;
        botoes[(atual + passo + botoes.length) % botoes.length].focus();
    }

    if (ampliadaAberta && (evento.key === "ArrowLeft" || evento.key === "ArrowRight")) {
        evento.preventDefault();
        const passo = evento.key === "ArrowRight" ? 1 : -1;
        mostrarFoto(fotoAmpliada + passo, passo);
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

const formAgendamento = document.getElementById("formAgendamento");
const mensagem = document.getElementById("mensagemAgendamento");
const listaServicos = document.getElementById("listaServicos");
const listaBarbeiros = document.getElementById("listaBarbeiros");
const listaHorarios = document.getElementById("listaHorarios");
const nomeCliente = document.getElementById("nomeCliente");

const DIAS_CURTOS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

// Mostra um aviso. Se receber um campo, é erro e o foco vai para ele
function avisar(texto, campo) {
    mensagem.textContent = texto;
    mensagem.classList.toggle("erro", Boolean(campo));
    if (campo) campo.focus();
}

// Lê a data do campo (dd/mm/aaaa) e devolve um Date
// Transforma [1, 3, 5] em "seg, qua e sex"
function listarDias(dias) {
    const nomes = dias.map(dia => DIAS_CURTOS[dia]);
    if (nomes.length === 1) return nomes[0];
    return `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}`;
}

// Cria os horários do dia, de 30 em 30 minutos
function gerarHorarios(data) {
    const { abre, fecha } = data.getDay() === 6 ? HORARIOS.sabado : HORARIOS.semana;
    const emMinutos = hora => {
        const [h, m] = hora.split(":").map(Number);
        return h * 60 + m;
    };

    const lista = [];

    // O último horário começa um intervalo antes de fechar
    for (let min = emMinutos(abre); min + INTERVALO <= emMinutos(fecha); min += INTERVALO) {
        const h = String(Math.floor(min / 60)).padStart(2, "0");
        const m = String(min % 60).padStart(2, "0");
        lista.push(`${h}:${m}`);
    }

    return lista;
}

// Tira os horários que já passaram (vale para o dia de hoje)
function horariosLivres(data) {
    const agora = new Date();

    return gerarHorarios(data).filter(hora => {
        const [h, m] = hora.split(":").map(Number);
        return new Date(data.getFullYear(), data.getMonth(), data.getDate(), h, m) > agora;
    });
}

function avisoHorarios(texto) {
    const p = document.createElement("p");
    p.className = "horarios-aviso";
    p.textContent = texto;
    listaHorarios.replaceChildren(p);
}

// Desenha os botões de horário
function mostrarHorarios() {
    if (!listaHorarios) return;

    const data = dataEscolhida();

    if (!barbeiroAtual || !data) {
        return avisoHorarios("Escolha o barbeiro e a data para ver os horários.");
    }

    const horarios = horariosLivres(data);

    if (horarios.length === 0) {
        return avisoHorarios("Não há mais horários nesse dia. Escolha outra data.");
    }

    listaHorarios.replaceChildren(...horarios.map(hora => {
        const rotulo = document.createElement("label");
        rotulo.className = "horario";

        const opcao = document.createElement("input");
        opcao.type = "radio";
        opcao.name = "horario";
        opcao.value = hora;

        const texto = document.createElement("span");
        texto.textContent = hora;

        rotulo.append(opcao, texto);
        return rotulo;
    }));
}

// Cria um grupo de cartões de escolha (botões de rádio)
function criarOpcoes(lista, grupo, itens) {
    lista.replaceChildren(...Object.entries(itens).map(([id, item]) => {
        const rotulo = document.createElement("label");
        rotulo.className = "opcao";

        const opcao = document.createElement("input");
        opcao.type = "radio";
        opcao.name = grupo;
        opcao.value = id;

        const corpo = document.createElement("span");
        corpo.className = "opcao-corpo";

        const icone = document.createElement("i");
        icone.className = `fa-solid ${item.icone}`;
        icone.setAttribute("aria-hidden", "true");

        const titulo = document.createElement("strong");
        titulo.textContent = item.nome;

        const detalhe = document.createElement("small");
        detalhe.textContent = item.detalhe;

        corpo.append(icone, titulo, detalhe);
        rotulo.append(opcao, corpo);
        return rotulo;
    }));
}

// Atualiza o resumo e marca os passos já feitos
function atualizarResumo() {
    const servico = servicoAtual ? SERVICOS[servicoAtual] : null;
    const barbeiro = barbeiroAtual ? BARBEIROS[barbeiroAtual] : null;
    const horario = formAgendamento.querySelector('input[name="horario"]:checked');

    const mostrar = (id, valor) => {
        const campo = document.getElementById(id);
        campo.textContent = valor || "—";
        campo.classList.toggle("vazio", !valor);
    };

    mostrar("resumoServico", servico && servico.nome);
    mostrar("resumoBarbeiro", barbeiro && barbeiro.nome);
    mostrar("resumoData", textoData());
    mostrar("resumoHorario", horario && horario.value);
    mostrar("resumoValor", servico && servico.preco);

    const passos = {
        passoServico: servico,
        passoBarbeiro: barbeiro,
        passoData: textoData(),
        passoHorario: horario,
        passoNome: nomeCliente.value.trim()
    };

    Object.entries(passos).forEach(([id, feito]) => {
        document.getElementById(id).classList.toggle("completo", Boolean(feito));
    });
}

// Ao trocar de barbeiro, o calendário e os horários recomeçam
function trocarBarbeiro(id) {
    barbeiroAtual = id;

    campoData.disabled = false;
    campoData.placeholder = "DD/MM/AAAA";

    if (calendario) {
        calendario.clear();
        calendario.redraw(); // refaz os dias liberados
    } else {
        campoData.value = "";
        if (avisoData) {
            const { nome, dias } = BARBEIROS[id];
            avisoData.textContent = `Calendário simples ativo. ${nome} atende: ${listarDias(dias)}.`;
        }
    }

    mostrarHorarios();
}

if (formAgendamento && mensagem && campoData && nomeCliente && listaServicos && listaBarbeiros && listaHorarios) {

    criarOpcoes(listaServicos, "servico", Object.fromEntries(
        Object.entries(SERVICOS).map(([id, s]) => [id, { nome: s.nome, detalhe: s.preco, icone: s.icone }])
    ));

    criarOpcoes(listaBarbeiros, "barbeiro", Object.fromEntries(
        Object.entries(BARBEIROS).map(([id, b]) => [id, { nome: b.nome, detalhe: listarDias(b.dias), icone: "fa-user-tie" }])
    ));

    atualizarResumo();

    // Escolhas feitas nos cartões
    formAgendamento.addEventListener("change", evento => {
        const campo = evento.target;

        if (campo.name === "servico") servicoAtual = campo.value;
        if (campo.name === "barbeiro") trocarBarbeiro(campo.value);

        atualizarResumo();
    });

    // Limpa o aviso quando a pessoa corrige algo
    formAgendamento.addEventListener("input", () => {
        avisar("");
        atualizarResumo();
    });

    formAgendamento.addEventListener("submit", evento => {
        evento.preventDefault(); // não recarrega a página

        if (!servicoAtual) return avisar("Escolha um serviço.", listaServicos.querySelector("input"));
        if (!barbeiroAtual) return avisar("Escolha o barbeiro.", listaBarbeiros.querySelector("input"));
        if (!campoData.value) return avisar("Escolha a data.", campoData);

        const data = lerData();
        const problema = problemaNaData(data);
        if (problema) {
            // tira a data vencida e o horário junto
            if (calendario) calendario.clear();
            else campoData.value = "";
            mostrarHorarios();
            atualizarResumo();
            return avisar(problema, campoData);
        }

        const escolhido = formAgendamento.querySelector('input[name="horario"]:checked');

        if (!escolhido) {
            return avisar("Escolha um horário.", listaHorarios.querySelector("input") || campoData);
        }

        if (!nomeCliente.value.trim()) return avisar("Digite seu nome.", nomeCliente);

        const servico = SERVICOS[servicoAtual];
        const barbeiro = BARBEIROS[barbeiroAtual];
        const horario = escolhido.value;

        if (!horariosLivres(data).includes(horario)) {
            return avisar("Esse horário não está mais disponível. Escolha outro.", escolhido);
        }

        const texto = [
            "Olá! Quero solicitar um agendamento.",
            `Nome: ${nomeCliente.value.trim()}`,
            `Serviço: ${servico.nome} - ${servico.preco}`,
            `Barbeiro: ${barbeiro.nome}`,
            `Data: ${textoData()}`,
            `Horário: ${horario}`
        ].join("\n");

        abrirDemo(texto, formAgendamento.querySelector(".botao-confirmar"));
    });
}