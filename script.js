const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

const hiddenElements =
    document.querySelectorAll(".hidden");

hiddenElements.forEach((element) => {
    observer.observe(element);
});

const chatButton =
    document.getElementById("chat-button");

const chatBox =
    document.getElementById("chat-box");

const chatBody =
    document.getElementById("chat-body");

if (!chatButton || !chatBox || !chatBody) {

    console.error(
        "Erro: elementos do chat não encontrados."
    );

} else {

    iniciarChat();

}

function iniciarChat() {

    const chatInput =
        document.getElementById("chat-input");

    const chatSend =
        document.getElementById("chat-send");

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

    function adicionarMensagem(remetente, texto) {

        chatBody.innerHTML += `
            <p>
                <strong>${remetente}:</strong>
                ${texto}
            </p>
        `;

        chatBody.scrollTop =
            chatBody.scrollHeight;

    }

    function mostrarDigitando() {

        const digitando =
            document.createElement("p");

        digitando.id = "digitando";

        digitando.innerHTML = `
            <strong>Sofia:</strong>

            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;

        chatBody.appendChild(digitando);

        chatBody.scrollTop =
            chatBody.scrollHeight;

    }

    function removerDigitando() {

        document
            .getElementById("digitando")
            ?.remove();

    }

    chatButton.addEventListener("click", () => {

        if (chatBox.style.display === "block") {

            chatBox.style.display = "none";

        } else {

            chatBox.style.display = "block";

        }

    });

    const chatOptions =
        document.querySelectorAll(".chat-option");

    chatOptions.forEach((button) => {

        button.addEventListener("click", () => {

            button.disabled = true;

            const sectionId =
                button.dataset.target;

            const section =
                document.getElementById(sectionId);

            const textoBotao =
                button.textContent.trim();

            if (!section) {

                console.warn(
                    `Seção "${sectionId}" não encontrada.`
                );

                button.disabled = false;

                return;

            }

            const resposta =
                respostas[sectionId] ||
                "Desculpe, ainda não tenho uma resposta para esse assunto.";

            adicionarMensagem(
                "Você",
                textoBotao
            );

            mostrarDigitando();

            const offset = 100;

            const topPosition =
                section.offsetTop - offset;

            window.scrollTo({
                top: topPosition,
                behavior: "smooth"
            });

            setTimeout(() => {

                removerDigitando();

                adicionarMensagem(
                    "Sofia",
                    resposta
                );

            }, 1500);

            setTimeout(() => {

                chatBox.style.display = "none";

            }, 2500);

            setTimeout(() => {

                button.disabled = false;

            }, 1000);

        });

    });

    function responderMensagem() {

        const mensagem =
            chatInput.value.trim();

        if (!mensagem) return;

        adicionarMensagem(
            "Você",
            mensagem
        );

        let resposta =
            "Desculpe, ainda não entendi sua pergunta.";

        const texto =
            mensagem.toLowerCase();

        if (
            texto.includes("serviço") ||
            texto.includes("servicos") ||
            texto.includes("transporte")
        ) {

            resposta =
                "Oferecemos transporte urbano, corporativo e entregas expressas.";

        } else if (
            texto.includes("empresa") ||
            texto.includes("sobre") ||
            texto.includes("história")
        ) {

            resposta =
                "A Move City nasceu com a missão de transformar a mobilidade urbana através da tecnologia.";

        } else if (
            texto.includes("contato") ||
            texto.includes("telefone") ||
            texto.includes("email") ||
            texto.includes("e-mail")
        ) {

            resposta =
                "Você pode falar conosco pelo e-mail contato@movecity.com.br ou pelo telefone (31) 99999-9999.";

        } else if (
            texto.includes("blog") ||
            texto.includes("notícias") ||
            texto.includes("noticias")
        ) {

            resposta =
                "Temos conteúdos sobre mobilidade, sustentabilidade e tendências do mercado.";

        }

        mostrarDigitando();

        setTimeout(() => {

            removerDigitando();

            adicionarMensagem(
                "Sofia",
                resposta
            );

        }, 1500);

        chatInput.value = "";

    }

    if (chatSend && chatInput) {

        chatSend.addEventListener(
            "click",
            responderMensagem
        );

        chatInput.addEventListener(
            "keypress",
            (event) => {

                if (event.key === "Enter") {
                    responderMensagem();
                }

            }
        );

    }

}