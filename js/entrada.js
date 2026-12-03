
/* =====================================
   OPERAÇÃO CRIS — PRIMEIRA PALAVRA-PASSE
===================================== */

document.addEventListener("submit", function (event) {

    if (event.target.id !== "password-form") {
        return;
    }

    event.preventDefault();

    const passwordInput = document.getElementById("surprise-password");
    const errorMessage = document.getElementById("password-error");

    if (!passwordInput || !errorMessage) {
        return;
    }

    if (passwordInput.value === "Cricri345") {

        errorMessage.textContent = "";
        passwordInput.value = "";

        navigateTo("envelope");

    } else {

        errorMessage.textContent = "Mor... A sério? Eu dei-te o papel...";

        passwordInput.value = "";
        passwordInput.focus();

    }

});


/* =====================================
   OPERAÇÃO CRIS — ABRIR ENVELOPE
===================================== */

document.addEventListener("click", function (event) {

    const envelopeArea = event.target.closest(".envelope-click-area");

    if (!envelopeArea) {
        return;
    }

    // Não abrir/fechar o envelope ao interagir
    // com os campos ou botões da carta.
    if (event.target.closest("form, input, button, a")) {
        return;
    }

    const envelopeToggle = document.getElementById("open-envelope");

    if (!envelopeToggle || envelopeToggle.checked) {
        return;
    }

    envelopeToggle.checked = true;

});


/* =====================================
   OPERAÇÃO CRIS — SEGUNDA PALAVRA-PASSE
===================================== */

document.addEventListener("submit", function (event) {

    if (event.target.id !== "letter-password-form") {
        return;
    }

    event.preventDefault();

    const passwordInput = document.getElementById("letter-password");
    const errorMessage = document.getElementById("letter-password-error");

    const lockedLetter = document.getElementById("letter-locked");
    const unlockedLetter = document.getElementById("letter-unlocked");

    if (
        !passwordInput ||
        !errorMessage ||
        !lockedLetter ||
        !unlockedLetter 
    ) {
        return;
    }

    if (passwordInput.value === "Pombinhos345") {

        // Palavra-passe correcta
        errorMessage.textContent = "";

        lockedLetter.hidden = true;
        unlockedLetter.hidden = false;

    
    } else {

        // Palavra-passe incorrecta
        errorMessage.textContent =
            "Hmm... acho que não é para ti esta carta";

        passwordInput.value = "";
        passwordInput.focus();

    }

});
