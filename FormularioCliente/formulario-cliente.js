const clienteForm = document.querySelector("#cliente-form");
const clienteMessage = document.querySelector("#cliente-message");
const consoleField = document.querySelector("#consola");
const gameField = document.querySelector("#juego");

if (clienteForm instanceof HTMLFormElement
    && clienteMessage instanceof HTMLElement
    && consoleField instanceof HTMLInputElement
    && gameField instanceof HTMLInputElement) {
    const selectedGame = new URLSearchParams(window.location.search);
    consoleField.value = selectedGame.get("consola") || "";
    gameField.value = selectedGame.get("juego") || "";

    if (!consoleField.value || !gameField.value) {
        const selectionNote = document.createElement("p");
        selectionNote.className = "proveedores-intro";
        selectionNote.textContent = "Selecciona primero un juego desde el catálogo.";
        clienteForm.prepend(selectionNote);
    }

    clienteForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!consoleField.value || !gameField.value) {
            clienteMessage.textContent = "Regresa al catálogo y selecciona una consola y un juego.";
            clienteMessage.hidden = false;
            return;
        }

        if (!clienteForm.reportValidity()) {
            return;
        }

        clienteMessage.textContent = "Los datos son válidos. No se guardaron ni se enviaron.";
        clienteMessage.hidden = false;
    });

    clienteForm.addEventListener("input", () => {
        clienteMessage.hidden = true;
    });

    clienteForm.addEventListener("reset", () => {
        clienteMessage.hidden = true;
    });
}
