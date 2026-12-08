
const fetchButton = document.querySelector("#fetch-button");
const paletteContainer = document.querySelector("#palette-container");
const colorInput = document.querySelector("#color-input");

// Fetch palettes from the API
async function fetchPalette() {
    const query = colorInput.value.trim();

    if (query === "") {
        paletteContainer.textContent = "Please enter a color theme.";
        return;
    }

    try {
        const response = await fetch(
            "https://colorfor.ai/api/public/v1/palette?query=" + encodeURIComponent(query)
        );

        if (!response.ok) {
            throw new Error("Could not fetch palette");
        }

        const result = await response.json();

        displayPalettes(result.palettes);

    } catch (error) {
        console.error("Could not fetch palette:", error);
        paletteContainer.textContent = "Could not load palettes.";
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

        palette.colors.forEach((color) => {
            const colorBox = document.createElement("div");

            colorBox.classList.add("color-box");
            colorBox.style.backgroundColor = color;

            colorsContainer.appendChild(colorBox);
        });

        // Create buttons
        const buttonContainer = document.createElement("div");

        const copyButton = document.createElement("button"); 
        copyButton.textContent = "Copy";

        const downloadButton = document.createElement("button");
        downloadButton.textContent = "Download";

        const favoriteButton = document.createElement("button");
        favoriteButton.textContent = "Favorite";

        buttonContainer.appendChild(copyButton);
        buttonContainer.appendChild(downloadButton);
        buttonContainer.appendChild(favoriteButton);

        //Add everything to the palette card
        paletteCard.appendChild(title);
        paletteCard.appendChild(colorsContainer);
        paletteCard.appendChild(buttonContainer);

        paletteContainer.appendChild(paletteCard);
    });
}

// Event listener
fetchButton.addEventListener("click", fetchPalette);
