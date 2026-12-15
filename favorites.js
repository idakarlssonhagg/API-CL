const favoriteContainer = document.querySelector("#favorites-container");

// Get favorites from localStorage
const favorite = JSON.parse(localStorage.getItem("favorites")) || [];

// Check if there are any saved favorite palettes
if (favorite.length === 0) {
    favoriteContainer.textContent = "You haven't saved any palettes yet!";
    favoriteContainer.classList.add("empty-favorites");
} else {

    // Loop through all saved palettes
    favorite.forEach((palette) => {

        const paletteCard = document.createElement("article");
        paletteCard.classList.add("palette-card");

        const title = document.createElement("h2");
        title.textContent = palette.label;

        const colorsContainer = document.createElement("div");
        colorsContainer.classList.add("colors-container");

        // Loop through all colors in the palette
        palette.colors.forEach((color) => {

            const colorBox = document.createElement("div");
            colorBox.classList.add("color-box");
            colorBox.style.backgroundColor = color;

            colorsContainer.appendChild(colorBox);
        });

        // Create a copy button
        const copyButton = document.createElement("button"); 
        copyButton.textContent = "Copy";

        copyButton.addEventListener("click", () => {
            const colors = palette.colors.join(", ");

            navigator.clipboard.writeText(colors).then(() => {
                copyButton.textContent = "Copied!";
                copyButton.classList.add("copied");
            });
        });
        // Create a remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            favorite.splice(favorite.indexOf(palette), 1);

            localStorage.setItem("favorites", JSON.stringify(favorite));

            paletteCard.remove();

            // Check if there are no favorites left
            if (favorite.length === 0) {
                favoriteContainer.textContent = "You haven't saved any palettes yet!";
                favoriteContainer.classList.add("empty-favorites")
            }
        });

        // Create button container
        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("palette-buttons");

        buttonContainer.appendChild(copyButton);
        buttonContainer.appendChild(removeButton);

        // Add everything to the palette card
        paletteCard.appendChild(title);
        paletteCard.appendChild(colorsContainer);
        paletteCard.appendChild(buttonContainer);

        favoriteContainer.appendChild(paletteCard);
    });
}   