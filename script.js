const fetchButton = document.querySelector("#fetch-button");
const paletteContainer = document.querySelector("#palette-container");
const colorInput = document.querySelector("#color-input");
const previewPalettes = document.querySelector(".preview-palettes");
const apiInput = document.querySelector("#api-url");

// Fetch palettes from the API
async function fetchPalette() {

    paletteContainer.classList.remove("error-message");

    const query = colorInput.value.trim();

    if (query === "") {
        paletteContainer.textContent = "Please enter a color theme.";
        paletteContainer.classList.add("error-message");
        return;
    }

    try {
        const apiUrl = apiInput.value.trim();

        if (apiUrl === "") {
            paletteContainer.textContent = "Please enter an API endpoint.";
            paletteContainer.classList.add("error-message");
            return;
        }

        const response = await fetch(
            apiUrl + "?query=" + encodeURIComponent(query)
        );

        if (!response.ok) {
            throw new Error("Could not fetch palette");
        }

        const result = await response.json();

        if (!result.palettes || result.palettes.length === 0) {
            paletteContainer.textContent = "No palettes found.";
            paletteContainer.classList.add("error-message");
            return;
        }

        displayPalettes(result.palettes);

    } catch (error) {
        console.error("Could not fetch palette:", error);
        paletteContainer.textContent = "Could not load palettes.";
        paletteContainer.classList.add("error-message");
    }
}

// Display palettes on the page
function displayPalettes(palettes) {
    paletteContainer.innerHTML = "";

    palettes.forEach((palette) => {
        const paletteCard = document.createElement("article");
        paletteCard.classList.add("palette-card");

        const title = document.createElement("h2");
        title.textContent = palette.label;

        const colorsContainer = document.createElement("div");
        colorsContainer.classList.add("colors-container");

        const colorsBox = document.createElement("div");
        colorsBox.classList.add("colors-box");

        // Add colors to the palette
        palette.colors.forEach((color) => {
            const colorBox = document.createElement("div");

            colorBox.classList.add("color-box");
            colorBox.style.backgroundColor = color;

            colorsContainer.appendChild(colorBox);
        });

        colorsBox.appendChild(colorsContainer);

        // Copy color codes
        const copyButton = document.createElement("button"); 
        copyButton.textContent = "Copy";

        copyButton.addEventListener("click", () => {
            const colors = palette.colors.join(", ");

            navigator.clipboard.writeText(colors).then(() => {
                copyButton.textContent = "Copied!";
                copyButton.classList.add("copied");
            });
        });

        // Save palette to favorites
        const favoriteButton = document.createElement("button");
        favoriteButton.textContent = "Favorite";

        // Makes it able to save your favorite palettes
        favoriteButton.addEventListener("click", () => {
            let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

            favorites.push(palette);

            localStorage.setItem("favorites", JSON.stringify(favorites));

            favoriteButton.textContent = "Saved!";
            favoriteButton.disabled = true;
        });

        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("palette-buttons");

        buttonContainer.appendChild(copyButton);
        buttonContainer.appendChild(favoriteButton);

        //Add everything to the palette card
        paletteCard.appendChild(title);
        paletteCard.appendChild(colorsBox);
        paletteCard.appendChild(buttonContainer);

        paletteContainer.appendChild(paletteCard);
    });
}

// Event listener button
fetchButton.addEventListener("click", fetchPalette);

// Search when pressing Enter
colorInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        fetchPalette();
    }
});

colorInput.addEventListener("input", () => {
    if (colorInput.value.trim() !== "") {
        previewPalettes.style.display = "none";
    }
});
