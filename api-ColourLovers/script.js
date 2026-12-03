
const fetchButton = document.querySelector("#fetch-button");
const paletteContainer = document.querySelector("#palette-container");
const colorInput = document.querySelector("#color-input");

// Fetch palettes from the API
async function fetchPalette() {
  const query = colorInput.value;

  if (query === "") {
    paletteContainer.textContent = "Please enter a color theme:"
    return;
  }

  try {
    const response = await fetch(
      "https://colorfor.ai/api/public/v1/palette?query=" + encodeURIComponent(query) // Encode the search text so spaces and special characters work in the URL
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

// Event listener
fetchButton.addEventListener("click", fetchPalette);