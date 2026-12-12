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

    chatButton.addEventListener("click", () => {

        if (chatBox.style.display === "block") {

            chatBox.style.display = "none";

        } else {

            chatBox.style.display = "block";

        }

    });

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

            chatBody.innerHTML += `
                <p>
                    <strong>Você:</strong>
                    ${textoBotao}
                </p>
            `;

            chatBody.innerHTML += `
                <p>
                    <strong>Sofia:</strong>
                    ${resposta}
                </p>
            `;

            const offset = 100;

            const topPosition =
                section.offsetTop - offset;

            window.scrollTo({
                top: topPosition,
                behavior: "smooth"
            });

            chatBody.scrollTop =
                chatBody.scrollHeight;

            setTimeout(() => {

                chatBox.style.display = "none";

            }, 800);

            setTimeout(() => {

                button.disabled = false;

            }, 1000);

        });

    });

    function responderMensagem() {

        const mensagem =
            chatInput.value.trim();

        if (!mensagem) return;

        chatBody.innerHTML += `
            <p>
                <strong>Você:</strong>
                ${mensagem}
            </p>
        `;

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

        chatBody.innerHTML += `
            <p>
                <strong>Sofia:</strong>
                ${resposta}
            </p>
        `;

        chatInput.value = "";

        chatBody.scrollTop =
            chatBody.scrollHeight;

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