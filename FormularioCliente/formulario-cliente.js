const clienteForm = document.querySelector("#cliente-form");
const clienteMessage = document.querySelector("#cliente-message");
const consoleField = document.querySelector("#consola");
const gameField = document.querySelector("#juego");
const quantityLabel = document.querySelector('label[for="cantidad"]');
const quantityField = document.querySelector("#cantidad");

if (clienteForm instanceof HTMLFormElement
    && clienteMessage instanceof HTMLElement
    && consoleField instanceof HTMLSelectElement
    && gameField instanceof HTMLSelectElement
    && quantityLabel instanceof HTMLLabelElement
    && quantityField instanceof HTMLInputElement) {
    const gamesByConsole = {
        "Nintendo Switch 2": [
            "Mario Kart 8 Deluxe",
            "Super Smash Bros. Ultimate",
            "Super Mario Wonder",
            "Overcooked! All You Can Eat",
            "Mario Kart World",
            "Nintendo Switch Sports",
            "Pokémon Unite",
            "Splatoon Raiders",
            "Kirbi Air Riders",
            "Online Retro"
        ],
        "PlayStation 3": [
            "Call of Duty",
            "Crash",
            "Dark Souls II",
            "FIFA",
            "Grand Theft Auto",
            "God of War",
            "Plants vs. Zombies",
            "Skate",
            "The Last of Us"
        ],
        "PlayStation 4": [
            "Bloodborne",
            "Ghost of Tsushima",
            "God of War",
            "JTA",
            "Red Dead Redemption 2",
            "Resident Evil 4",
            "Resident Evil 4 Remake",
            "Marvel's Spider-Man: Miles Morales",
            "The Last of Us",
            "The Witcher 3: Wild Hunt",
            "Uncharted 4: A Thief's End",
            "Elden Ring"
        ],
        "Sega": [
            "Fighting Vipers",
            "NiGHTS into Dreams",
            "Rayman",
            "Sonic the Hedgehog 4",
            "Sonic Jam",
            "Sonic Mania",
            "Sonic R",
            "Sonic the Fighters",
            "Warcraft II: The Dark Saga"
        ],
        "Super Nintendo": [
            "Super Mario All-Stars",
            "Doom",
            "F-Zero",
            "Kirby's Fun Pak",
            "Super Mario World",
            "Super Mario Kart",
            "Mega Man X",
            "Super Metroid",
            "Star Fox 2",
            "Super Mario World 2: Yoshi's Island"
        ],
        "Nintendo Entertainment System": [
            "Castlevania",
            "Doom",
            "Dragon Quest",
            "Kirby's Adventure",
            "Mario Bros.",
            "Super Mario Bros.",
            "Mega Man",
            "Metroid",
            "NES Online Collection",
            "The Legend of Zelda",
            "Zelda II: The Adventure of Link"
        ],
        "Nintendo Wii y Wii U": [
            "Bakugan Battle Brawlers",
            "Super Smash Bros. Brawl",
            "Mario Kart Wii",
            "Super Mario Galaxy",
            "Super Mario Galaxy 2",
            "New Super Mario Bros. Wii",
            "Mario Party 8",
            "Wii Sports Resort",
            "Wii Sports",
            "The Legend of Zelda: Skyward Sword"
        ],
        "Xbox 360": [
            "Call of Duty 4: Modern Warfare",
            "Cyberpunk",
            "E-Day",
            "Fortnite",
            "Forza Horizon 6",
            "Grand Theft Auto VI",
            "Guitar Hero",
            "Halo Infinite",
            "Minecraft",
            "Star Wars Zero"
        ],
        "la máquina arcade multijuegos": [
            "Donkey Kong",
            "Galaga",
            "Guitar Hero",
            "Pac-Man",
            "Pump It Up",
            "PxG",
            "The Simpsons",
            "Space Invaders",
            "Carreras arcade",
            "Street Fighter"
        ]
    };

    const query = new URLSearchParams(window.location.search);
    const selectedConsole = query.get("consola") || "";
    const selectedGame = query.get("juego") || "";

    Object.keys(gamesByConsole).forEach((consoleName) => {
        const option = document.createElement("option");
        option.value = consoleName;
        option.textContent = consoleName;
        consoleField.append(option);
    });

    consoleField.value = Object.prototype.hasOwnProperty.call(gamesByConsole, selectedConsole)
        ? selectedConsole
        : "";

    const populateGames = (gameToSelect = "") => {
        gameField.replaceChildren();

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = consoleField.value
            ? "Selecciona un juego"
            : "Primero selecciona una consola";
        placeholder.defaultSelected = true;
        gameField.append(placeholder);

        const games = gamesByConsole[consoleField.value] || [];
        games.forEach((gameName) => {
            const option = document.createElement("option");
            option.value = gameName;
            option.textContent = gameName;
            gameField.append(option);
        });

        gameField.disabled = !consoleField.value;
        gameField.value = games.includes(gameToSelect) ? gameToSelect : "";
    };

    const updateQuantityType = () => {
        const usesTokens = consoleField.value === "la máquina arcade multijuegos";
        const nextName = usesTokens ? "cantidad_tokens" : "cantidad_horas";

        if (quantityField.name !== nextName) {
            quantityField.value = "";
        }

        quantityLabel.textContent = usesTokens ? "Cantidad de tokens" : "Cantidad de horas";
        quantityField.name = nextName;
        quantityField.placeholder = usesTokens ? "Ej. 10" : "Ej. 2";
    };

    populateGames(selectedGame);
    updateQuantityType();
    consoleField.addEventListener("change", () => {
        populateGames();
        updateQuantityType();
        clienteMessage.hidden = true;
    });

    clienteForm.addEventListener("submit", (event) => {
        event.preventDefault();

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
        window.setTimeout(() => {
            populateGames();
            updateQuantityType();
            clienteMessage.hidden = true;
        }, 0);
    });
}
