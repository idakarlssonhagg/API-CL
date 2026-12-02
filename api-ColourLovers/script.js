
const fetchButton = document.querySelector("#fetch-button");
const paletteContainer = document.querySelector("#palette-container");

async function fetchPalette() {
  try {
    const response = await fetch(
      "https://colorfor.ai/api/public/v1/palette?query=coffee+shop"
    );

    if (!response.ok) {
      throw new Error("Could not fetch palette");
    }

    const result = await response.json();

    displayPaletters(result.palettes);
    } catch (error) {
    console.error("Could not fetch palette:", error);
    paletteContainer.textContent = "Could not load palettes.";
    }
}

function displayPaletters(palettes) {
    paletteContainer.innerHTML = "";

    palettes.forEach((palette) => {
        const paletteCard = document.createElement("article");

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

        paletteCard.append(title, colorsContainer);
        paletteContainer.appendChild(paletteCard);      
    });
}

fetchButton.addEventListener("click", fetchPalette);