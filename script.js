const hiddenElements = document.querySelectorAll(".hidden");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    });

    hiddenElements.forEach((element) => {
        observer.observe(element);
    });

} else {

    hiddenElements.forEach((element) => {
        element.classList.add("show");
    });

}

const chatButton = document.getElementById("chat-button");
const chatBox = document.getElementById("chat-box");
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatClear = document.getElementById("chat-clear");

if (
    !chatButton ||
    !chatBox ||
    !chatBody ||
    !chatInput ||
    !chatSend
) {

    console.error(
        "Erro: um ou mais elementos do chat não foram encontrados."
    );

} else {

    iniciarChat();

}

function iniciarChat() {

    const CHAVE_HISTORICO = "moveCitySofiaHistorico";

    const LIMITE_HISTORICO = 100;

    let historico = [];

    let sofiaDigitando = false;

    let temporizadorFechamento = null;

    const chatOptions = document.querySelectorAll(".chat-option");

    const respostas = {

        servicos:
            "Oferecemos transporte urbano, transporte corporativo e entregas expressas.",

        sobre:
            "A Move City nasceu para transformar a mobilidade urbana através da tecnologia e da inovação.",

        blog:
            "Temos conteúdos sobre mobilidade, economia, sustentabilidade e tendências do setor.",

        contato:
            "Você pode entrar em contato pelo e-mail contato@movecity.com.br ou pelo telefone (31) 99999-9999."

    };

    function rolarConversa() {

        chatBody.scrollTop = chatBody.scrollHeight;

    }

    function salvarHistorico() {

        try {

            localStorage.setItem(
                CHAVE_HISTORICO,
                JSON.stringify(historico)
            );

        } catch (erro) {

            console.warn(
                "Não foi possível salvar o histórico da Sofia.",
                erro
            );

        }

    }

    function adicionarMensagem(
        remetente,
        texto,
        horarioOriginal = null,
        salvar = true
    ) {

        const mensagem = document.createElement("div");

        mensagem.classList.add("chat-message");

        const nome = document.createElement("strong");

        nome.textContent = remetente + ":";

        const conteudo = document.createElement("span");

        conteudo.textContent = texto;

        const horario = document.createElement("small");

        const horaMensagem = horarioOriginal ||
            new Date().toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit"
            });

        horario.textContent = horaMensagem;

        horario.classList.add("chat-time");

        mensagem.appendChild(nome);
        mensagem.appendChild(conteudo);
        mensagem.appendChild(horario);

        if (remetente === "Você") {

            mensagem.classList.add("user-message");

            chatBody.appendChild(mensagem);

        } else {

            mensagem.classList.add("sofia-message");

            const container = document.createElement("div");

            container.classList.add("sofia-message-container");

            const avatar = document.createElement("img");

            avatar.src = "./assets/sofia-avatar.webp";

            avatar.alt = "Sofia";

            avatar.classList.add("sofia-avatar-message");

            container.appendChild(avatar);
            container.appendChild(mensagem);

            chatBody.appendChild(container);

        }

        if (salvar) {

            historico.push({
                remetente: remetente,
                texto: texto,
                horario: horaMensagem
            });

            if (historico.length > LIMITE_HISTORICO) {

                historico = historico.slice(-LIMITE_HISTORICO);

            }

            salvarHistorico();

        }

        rolarConversa();

    }

    function carregarHistorico() {

        try {

            const dados = localStorage.getItem(CHAVE_HISTORICO);

            if (!dados) return;

            const mensagens = JSON.parse(dados);

            if (!Array.isArray(mensagens)) return;

            historico = mensagens.filter((item) => {

                return (
                    item &&
                    (item.remetente === "Você" ||
                     item.remetente === "Sofia") &&
                    typeof item.texto === "string" &&
                    typeof item.horario === "string"
                );

            }).slice(-LIMITE_HISTORICO);

            historico.forEach((item) => {

                adicionarMensagem(
                    item.remetente,
                    item.texto,
                    item.horario,
                    false
                );

            });

        } catch (erro) {

            console.warn(
                "Não foi possível recuperar o histórico da Sofia.",
                erro
            );

        }

    }

    function removerDigitando() {

        const indicador = document.getElementById("digitando");

        if (indicador) {

            indicador.remove();

        }

    }

    function mostrarDigitando() {

        removerDigitando();

        const container = document.createElement("div");

        container.id = "digitando";

        container.classList.add("sofia-message-container");

        const avatar = document.createElement("img");

        avatar.src = "./assets/sofia-avatar.webp";

        avatar.alt = "Sofia";

        avatar.classList.add("sofia-avatar-message");

        const mensagem = document.createElement("div");

        mensagem.classList.add(
            "chat-message",
            "sofia-message",
            "typing-message"
        );

        const nome = document.createElement("strong");

        nome.textContent = "Sofia:";

        const indicador = document.createElement("div");

        indicador.classList.add("typing-indicator");

        indicador.setAttribute(
            "aria-label",
            "Sofia está digitando"
        );

        for (let i = 0; i < 3; i++) {

            const bolinha = document.createElement("span");

            bolinha.setAttribute("aria-hidden", "true");

            indicador.appendChild(bolinha);

        }

        mensagem.appendChild(nome);
        mensagem.appendChild(indicador);

        container.appendChild(avatar);
        container.appendChild(mensagem);

        chatBody.appendChild(container);

        rolarConversa();

    }

    function atualizarControles() {

        chatSend.disabled = sofiaDigitando;

        chatInput.disabled = sofiaDigitando;

        chatOptions.forEach((button) => {

            button.disabled = sofiaDigitando;

        });

        if (chatClear) {

            chatClear.disabled = sofiaDigitando;

        }

    }

    function cancelarFechamento() {

        if (temporizadorFechamento !== null) {

            clearTimeout(temporizadorFechamento);

            temporizadorFechamento = null;

        }

    }

    function abrirChat() {

        cancelarFechamento();

        chatBox.style.display = "flex";

        chatButton.setAttribute("aria-expanded", "true");

        rolarConversa();

        if (!sofiaDigitando) {

            chatInput.focus();

        }

    }

    function fecharChat() {

        cancelarFechamento();

        chatBox.style.display = "none";

        chatButton.setAttribute("aria-expanded", "false");

    }

    chatButton.setAttribute("aria-controls", "chat-box");
    chatButton.setAttribute("aria-expanded", "false");

    chatButton.addEventListener("click", () => {

        if (chatBox.style.display === "flex") {

            fecharChat();

        } else {

            abrirChat();

        }

    });

    function responderSofia(resposta, fecharDepois = false) {

        if (sofiaDigitando) return;

        sofiaDigitando = true;

        atualizarControles();

        mostrarDigitando();

        setTimeout(() => {

            removerDigitando();

            adicionarMensagem("Sofia", resposta);

            sofiaDigitando = false;

            atualizarControles();

            if (fecharDepois) {

                temporizadorFechamento = setTimeout(() => {

                    fecharChat();

                }, 1000);

            }

        }, 1500);

    }

    chatOptions.forEach((button) => {

        button.addEventListener("click", () => {

            if (sofiaDigitando) return;

            cancelarFechamento();

            const sectionId = button.dataset.target;

            const section = document.getElementById(sectionId);

            const textoBotao = button.textContent.trim();

            if (!section) {

                console.warn(
                    `Seção "${sectionId}" não encontrada.`
                );

                return;

            }

            const resposta =
                respostas[sectionId] ||
                "Desculpe, ainda não tenho uma resposta para esse assunto.";

            adicionarMensagem("Você", textoBotao);

            responderSofia(resposta, true);

            const header = document.querySelector("header");

            const offset = header
                ? header.getBoundingClientRect().height + 10
                : 100;

            const topPosition =
                section.getBoundingClientRect().top +
                window.scrollY -
                offset;

            window.scrollTo({
                top: Math.max(0, topPosition),
                behavior: "smooth"
            });

        });

    });

    function obterResposta(mensagem) {

        const texto = mensagem
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

        if (texto.includes("bom dia")) {

            return "Bom dia! Seja bem-vindo à Move City. Como posso ajudar você hoje?";

        }

        if (texto.includes("boa tarde")) {

            return "Boa tarde! É um prazer receber você. Como posso ajudar?";

        }

        if (texto.includes("boa noite")) {

            return "Boa noite! Seja bem-vindo à Move City. Em que posso ajudar?";

        }

        if (
            texto === "oi" ||
            texto === "ola" ||
            texto === "e ai" ||
            texto === "hey"
        ) {

            return "Olá! Eu sou a Sofia, assistente virtual da Move City. Como posso ajudar você?";

        }

        if (
            texto.includes("obrigado") ||
            texto.includes("obrigada") ||
            texto.includes("valeu")
        ) {

            return "Por nada! Estou aqui para ajudar sempre que precisar.";

        }

        if (
            texto.includes("tchau") ||
            texto.includes("ate logo")
        ) {

            return "Até logo! Foi um prazer conversar com você. Volte sempre!";

        }

        if (
            texto.includes("servico") ||
            texto.includes("transporte") ||
            texto.includes("entrega")
        ) {

            return "Oferecemos transporte urbano, transporte corporativo e entregas expressas.";

        }

        if (
            texto.includes("empresa") ||
            texto.includes("sobre") ||
            texto.includes("historia")
        ) {

            return "A Move City nasceu com a missão de transformar a mobilidade urbana através da tecnologia.";

        }

        if (
            texto.includes("contato") ||
            texto.includes("telefone") ||
            texto.includes("email") ||
            texto.includes("e-mail")
        ) {

            return "Você pode falar conosco pelo e-mail contato@movecity.com.br ou pelo telefone (31) 99999-9999.";

        }

        if (
            texto.includes("blog") ||
            texto.includes("noticia")
        ) {

            return "Temos conteúdos sobre mobilidade, sustentabilidade e tendências do mercado.";

        }

        return "Ainda estou aprendendo! Você pode perguntar sobre nossos serviços, a empresa, notícias ou formas de contato.";

    }

    function responderMensagem() {

        if (sofiaDigitando) return;

        const mensagem = chatInput.value.trim();

        if (!mensagem) {

            chatInput.focus();

            return;

        }

        cancelarFechamento();

        adicionarMensagem("Você", mensagem);

        chatInput.value = "";

        const resposta = obterResposta(mensagem);

        responderSofia(resposta);

    }

    chatSend.addEventListener("click", responderMensagem);

    chatInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !event.isComposing) {

            event.preventDefault();

            responderMensagem();

        }

    });

    if (chatClear) {

        chatClear.addEventListener("click", () => {

            if (sofiaDigitando) return;

            const confirmar = window.confirm(
                "Deseja realmente apagar o histórico da conversa?"
            );

            if (!confirmar) return;

            historico = [];

            try {

                localStorage.removeItem(CHAVE_HISTORICO);

            } catch (erro) {

                console.warn(
                    "Não foi possível remover o histórico.",
                    erro
                );

            }

            chatBody.querySelectorAll(
                ".chat-message, .sofia-message-container"
            ).forEach((elemento) => {

                elemento.remove();

            });

            rolarConversa();

        });

    }

    carregarHistorico();

}