
const fetchButton = document.querySelector("#fetch-button");
const paletteContainer = document.querySelector("#palette-container");
const colorInput = document.querySelector("#color-input");

let vairant = 0;

// Fetch palettes from the API
async function fetchPalette() {
    const query = colorInput.value.trim();

    if (query === "") {
        paletteContainer.textContent = "Please enter a color theme.";
        return;
    }

    try {
        const response = await fetch(
            "https://colorui.io/api/v1/palette?prompt=" + encodeURIComponent(query)
        );

        if (!response.ok) {
            throw new Error("Could not fetch palette");
        }

        const result = await response.json();

        console.log(result);

    } catch (error) {
        console.error("Could not fetch palette:", error);
        paletteContainer.textContent = "Could not load palettes.";
    }
}

  // Display palettes on the page
  function displayPalettes(colors, query) {
      paletteContainer.innerHTML = "";

      const paletteCard = document.createElement("article");

      const title = document.createElement("h2");
      title.textContent = "Palette for " + query;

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
}

// Event listener
fetchButton.addEventListener("click", fetchPalette);