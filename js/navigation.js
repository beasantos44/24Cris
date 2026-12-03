
/* =====================================
   OPERAÇÃO CRIS — SISTEMA DE NAVEGAÇÃO
===================================== */

const screenContainer = document.getElementById("screen-container");
const screenStyle = document.getElementById("screen-style");

let currentScreen = null;
const navigationHistory = [];

const validScreens = [
    "inicio",
    "envelope",
    "boas-vindas",
    "calendario",
    "mapa",
    "hotel",
    "parque",
    "elementos",
    "surpresa"
];

const fallbackScreens = {
    "inicio": "inicio",
    "envelope": "inicio",
    "boas-vindas": "envelope",
    "calendario": "boas-vindas",
    "mapa": "calendario",
    "hotel": "mapa",
    "parque": "mapa",
    "elementos": "parque",
    "surpresa": "elementos"
};


/* Obter ecrã indicado no URL */

function getScreenFromURL() {

    const params = new URLSearchParams(window.location.search);
    const requestedScreen = params.get("screen");

    if (requestedScreen && validScreens.includes(requestedScreen)) {
        return requestedScreen;
    }

    return "inicio";
}


/* Carregar um ecrã */

async function loadScreen(screenName) {

    if (!validScreens.includes(screenName)) {
        console.error("Ecrã inválido:", screenName);
        return false;
    }

    try {

        const response = await fetch(`screens/${screenName}.html`);

        if (!response.ok) {
            throw new Error(`Erro ao carregar ${screenName}`);
        }

        const html = await response.text();

        screenContainer.innerHTML = html;
        screenStyle.href = `css/screens/${screenName}.css`;

        currentScreen = screenName;

        document.dispatchEvent(
            new CustomEvent("screenLoaded", {
                detail: { screen: screenName }
            })
        );

        return true;

    } catch (error) {

        console.error("Erro ao carregar o ecrã:", error);

        return false;

    }
}


/* Navegar para outro ecrã */

async function navigateTo(screenName, addToHistory = true) {

    if (!validScreens.includes(screenName)) {
        console.error("Ecrã não encontrado:", screenName);
        return;
    }

    const previousScreen = currentScreen;

    if (addToHistory && previousScreen && previousScreen !== screenName) {
        navigationHistory.push(previousScreen);
    }

    const loaded = await loadScreen(screenName);

    if (!loaded) {

        if (previousScreen) {
            currentScreen = previousScreen;
        }

        const fallback = fallbackScreens[screenName];

        if (fallback && fallback !== screenName) {
            await navigateTo(fallback, false);
        }
    }

}


/* Voltar ao ecrã anterior */

function goBack() {

    if (navigationHistory.length > 0) {

        const previousScreen = navigationHistory.pop();

        navigateTo(previousScreen, false);

        return;
    }

    const fallback = fallbackScreens[currentScreen];

    if (fallback && fallback !== currentScreen) {
        navigateTo(fallback, false);
    }

}


/* Eventos dos botões de navegação */

document.addEventListener("click", function (event) {

    const goButton = event.target.closest("[data-go]");

    if (goButton) {

        const destination = goButton.dataset.go;

        if (destination) {
            navigateTo(destination);
        }

        return;
    }


    const restartButton = event.target.closest("[data-restart]");

    if (restartButton) {

        const destination = restartButton.dataset.restart;

        navigationHistory.length = 0;

        navigateTo(destination, false);

        return;
    }


    const backButton = event.target.closest("[data-back]");

    if (backButton) {
        goBack();
    }

});


/* Inicialização */

navigateTo(getScreenFromURL(), false);
