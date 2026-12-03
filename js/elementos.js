
/* =====================================
   OPERAÇÃO CRIS — OS QUATRO ELEMENTOS
===================================== */

const elementsData = [
    {
        name: "TERRA",
        symbol: "🌱",
        title: "Onde a luz quase não chega...",
        riddle:
            " ",
        answer: "mina",
        options: [
            { id: "pontes", text: "BTT" },
            { id: "mina", text: "Mina Subterrânea" },
            { id: "paintball", text: "Orientação" },
            { id: "bungee", text: "Caça ao Tesouro" }
        ],
        activity: "Mina Labirinto Subterrânea",
        image: "assets/imagens/mina.jpg",
        description:
            "Vamos explorar um labirinto escondido debaixo da terra, descobrir os seus caminhos e enfrentar os seus mistérios.",
        time: "14:00"
    },

    {
        name: "FOGO",
        symbol: "🔥",
        title: "Prepara-te para a acção...",
        riddle:
            " ",
        answer: "paintball",
        options: [
            { id: "mina", text: "Mina Subterrânea" },
            { id: "bungee", text: "Tiro ao Alvo" },
            { id: "paintball", text: "Paintball" },
            { id: "pontes", text: "Canoagem" }
        ],
        activity: "Paintball",
        image: "assets/imagens/paintball.jpg",
        description:
            "Está na hora de formar equipas, pensar numa estratégia e tentar acertar no adversário. Cada um terá 100 bolas para dar o seu melhor!",
        time: "16:00"
    },

    {
        name: "AR",
        symbol: "🌬️",
        title: "É preciso ganhar coragem...",
        riddle:
            " ",
        answer: "pontes",
        options: [
            { id: "paintball", text: "Slide" },
            { id: "pontes", text: "Pontes Suspensas" },
            { id: "mina", text: "Trapézio" },
            { id: "bungee", text: "Salto de Pêndulo" }
        ],
        activity: "38 Pontes Suspensas",
        image: "assets/imagens/pontes.jpg",
        description:
            "Vamos atravessar 38 pontes suspensas, rodeados pela natureza. Um percurso nas alturas que vai pôr à prova o nosso equilíbrio e a nossa coragem!",
        time: "10:00"
    },

    {
        name: "ÁGUA",
        symbol: "💧",
        activity: "Bungee Jumping",
        image: "assets/imagens/bungee.jpg",
        description:
            "Um salto de 25 metros de altura! Porque aparentemente um fim de semana tranquilo não fazia parte dos nossos planos.",
        time: "12:00"
    }
];

let currentElementIndex = 0;
let elementGameInitialized = false;


/* Baralhar as opções */
function shuffleOptions(options) {

    const shuffled = [...options];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


/* Inicializar o jogo */
function initializeElements() {

    const screen = document.querySelector(".elements-screen");

    if (!screen) return;

    currentElementIndex = 0;
    elementGameInitialized = true;

    const cards = screen.querySelectorAll(".element-card");
    const container = screen.querySelector("#element-cards");

    container.classList.remove("has-selection", "all-revealed");

    cards.forEach((card, index) => {

        card.classList.remove(
            "is-selected",
            "is-flipped",
            "is-complete",
            "is-locked",
            "is-current"
        );

        card.querySelector(".card-front img").src =
            `assets/imagens/${["terra", "fogo", "ar", "agua"][index]}.jpg`;

        card.querySelector(".card-front img").alt =
            `Elemento ${elementsData[index].name}`;

        card.querySelector(".card-title").textContent =
            elementsData[index].name;

        card.querySelector(".card-symbol").textContent =
            elementsData[index].symbol;

        card.querySelector(".card-symbol").style.display = "";

        card.querySelector(".card-activity-name").textContent = "";
        card.querySelector(".card-activity-name").style.display = "none";

        card.querySelector(".card-back-content").innerHTML = "";

        card.classList.toggle("is-current", index === 0);
        card.classList.toggle("is-locked", index !== 0);
    });

    screen.querySelector("#cards-instruction").textContent =
        "Clica na primeira carta para começar.";

    screen.querySelector("#elements-intro").textContent =
        "4 Elementos. 4 Experiências. Escolhe as cartas, desvenda os desafios e descobre o que temos à nossa espera.";
}


/* Criar o conteúdo da adivinha */
function renderRiddle(card, data) {

    const content = card.querySelector(".card-back-content");

    const shuffled = shuffleOptions(data.options);

    content.innerHTML = `
        <p class="card-back-label">ADIVINHA</p>

        <h2>${data.title}</h2>

        <p class="card-riddle">${data.riddle}</p>

        <p class="card-question">QUE ATIVIDADE SERÁ?</p>

        <div class="card-options">
            ${shuffled.map(option => `
                <button type="button" data-answer="${option.id}">
                    ${option.text}
                </button>
            `).join("")}
        </div>

        <p class="card-feedback"></p>
    `;
}


/* Mostrar a história especial da Água */
function renderWaterStory(card) {

    const content = card.querySelector(".card-back-content");

    content.innerHTML = `
        <p class="card-back-label">UMA PEQUENA MUDANÇA DE PLANOS...</p>

        <h2>O elemento Água</h2>

        <div class="card-water-story">

            <p>
                Inicialmente, tinha pensado numa atividade que envolvia
                água, natureza e muita aventura:
                <strong>Canyoning!</strong>
            </p>

            <p>
                Acho mesmo que ias gostar... Mas há um pequeno detalhe...
                esta atividade exige um mínimo de
                <strong>6 pessoas</strong> e, como somos só dois,
                tive de procurar uma alternativa que acho que vais gostar ainda mais.
            </p>

            <p class="card-water-highlight">
                Por isso, preparei uma surpresa diferente...
            </p>

        </div>

        <button class="card-next-button" data-water-reveal>
            DESCOBRIR A SURPRESA →
        </button>
    `;
}


/* Mostrar o resultado no verso da carta */
function renderActivityResult(card, data, isLast) {

    const content = card.querySelector(".card-back-content");

    content.innerHTML = `
        <p class="card-back-label">A EXPERIÊNCIA QUE TE ESPERA</p>

        <img
            class="card-result-image"
            src="${data.image}"
            alt="${data.activity}"
        >

        <p class="card-result-element">
            ${data.symbol} ${data.name}
        </p>

        <h2 class="card-result-title">${data.activity}</h2>

        <p class="card-result-description">
            ${data.description}
        </p>

        <div class="card-result-time">${data.time}</div>

        <button class="card-next-button" data-next-element>
            ${isLast ? "OS 4 ELEMENTOS →" : "DESCOBRIR PRÓXIMO ELEMENTO →"}
        </button>
    `;
}


/* Seleccionar e virar uma carta */
function selectElement(index) {

    if (index !== currentElementIndex) return;

    const screen = document.querySelector(".elements-screen");
    const container = screen.querySelector("#element-cards");
    const cards = container.querySelectorAll(".element-card");

    const card = cards[index];
    const data = elementsData[index];

    // Impedir nova selecção
    if (card.classList.contains("is-selected")) return;

    // Preparar a carta para ir para o centro
    container.classList.add("has-selection");
    card.classList.add("is-selected");

    screen.querySelector("#cards-instruction").textContent =
        `${data.name} — vamos descobrir o que esconde esta carta.`;

    // Preparar o conteúdo do verso antes de virar
    if (index === 3) {
        renderWaterStory(card);
    } else {
        renderRiddle(card, data);
    }

    // Dar tempo para a carta chegar ao centro antes de virar
    setTimeout(() => {

        card.classList.add("is-flipped");

        setTimeout(() => {
            card.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 350);

    }, 650);
}


/* Verificar a resposta */
function checkAnswer(button) {

    const data = elementsData[currentElementIndex];
    const card = button.closest(".element-card");

    if (!card || card.classList.contains("is-complete")) return;

    const feedback = card.querySelector(".card-feedback");

    if (button.dataset.answer === data.answer) {

        // Resposta certa
        renderActivityResult(
            card,
            data,
            currentElementIndex === 3
        );

    } else {

        // Resposta errada
        feedback.textContent = "Não é essa! Tenta outra vez. 😉";
    }
}


/* Revelar a surpresa do Bungee Jumping */
function revealWaterSurprise(button) {

    const card = button.closest(".element-card");

    if (!card) return;

    renderActivityResult(
        card,
        elementsData[3],
        true
    );
}


/* Guardar a actividade na frente da carta */
function completeCard(card, data) {

    const front = card.querySelector(".card-front");

    // Substituir a imagem do elemento pela imagem da actividade
    const image = front.querySelector("img");

    image.src = data.image;
    image.alt = data.activity;

    // Mostrar o nome da actividade
    front.querySelector(".card-title").textContent =
        data.activity;

    // Mostrar o elemento e o horário
    front.querySelector(".card-activity-name").textContent =
        `${data.symbol} ${data.name} · ${data.time}`;

    front.querySelector(".card-activity-name").style.display = "block";

    // Esconder o símbolo isolado
    front.querySelector(".card-symbol").style.display = "none";

    // Marcar a carta como descoberta
    card.classList.add("is-complete");
    card.classList.remove("is-current", "is-locked");
}


/* Avançar para a carta seguinte */
function nextElement() {

    const screen = document.querySelector(".elements-screen");
    const container = screen.querySelector("#element-cards");
    const cards = container.querySelectorAll(".element-card");

    const currentCard = cards[currentElementIndex];
    const currentData = elementsData[currentElementIndex];

    // Guardar a actividade na frente da carta
    completeCard(currentCard, currentData);

    // Recolocar a carta na grelha
    currentCard.classList.remove("is-selected", "is-flipped");
    container.classList.remove("has-selection");

    // Última carta: revelar os quatro elementos
    if (currentElementIndex === 3) {

        container.classList.add("all-revealed");

        const finalButton = document.getElementById("final-surprise-button");
        if (finalButton) {
            finalButton.hidden = false;
        }

        screen.querySelector("#elements-intro").textContent =
            "Quatro elementos, quatro experiências e muitas memórias para criar.";

        screen.querySelector("#cards-instruction").textContent =
            "OS QUATRO ELEMENTOS ESTÃO DESCOBERTOS ❤️";

        return;
    }

    // Passar à carta seguinte
    currentElementIndex++;

    const nextCard = cards[currentElementIndex];

    nextCard.classList.remove("is-locked");
    nextCard.classList.add("is-current");

    screen.querySelector("#cards-instruction").textContent =
        `Muito bem! Agora chegou a vez do elemento ${elementsData[currentElementIndex].name}.`;

    // Voltar ao início para mostrar a grelha
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Eventos de clique */
document.addEventListener("click", (event) => {

    if (!elementGameInitialized) return;

    const selectButton = event.target.closest("[data-select-element]");

    if (selectButton) {

        const card = selectButton.closest(".element-card");
        const index = Number(card.dataset.element);

        selectElement(index);
        return;
    }

    const answerButton = event.target.closest("[data-answer]");

    if (answerButton) {
        checkAnswer(answerButton);
        return;
    }

    const waterButton = event.target.closest("[data-water-reveal]");

    if (waterButton) {
        revealWaterSurprise(waterButton);
        return;
    }

    const nextButton = event.target.closest("[data-next-element]");

    if (nextButton) {
        nextElement();
    }

});


/* Inicializar quando o ecrã é carregado */
document.addEventListener("screenLoaded", (event) => {

    if (event.detail.screen === "elementos") {
        initializeElements();
    }

});
