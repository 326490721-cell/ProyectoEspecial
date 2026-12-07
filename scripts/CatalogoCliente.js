const catalogCards = document.querySelectorAll(".console-card");

catalogCards.forEach((card) => {
    const gameName = card.querySelector("figcaption")?.textContent.trim();
    const carousel = card.closest(".carrusel");
    const consoleName = carousel
        ?.getAttribute("aria-label")
        ?.replace(/^Juegos de /, "")
        .trim();

    if (!gameName || !consoleName) {
        return;
    }

    const button = document.createElement("button");
    button.className = "catalog-select-button";
    button.type = "button";
    button.textContent = "Elegir este juego";
    button.setAttribute("aria-label", `Elegir ${gameName} para ${consoleName}`);
    button.addEventListener("click", () => {
        const query = new URLSearchParams({
            consola: consoleName,
            juego: gameName
        });
        window.location.href = `FormularioCliente/FormularioCliente.html?${query.toString()}`;
    });

    card.append(button);
});
