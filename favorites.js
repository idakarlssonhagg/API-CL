const favoriteContainer = document.querySelector("#favorites-container");

const favorite = JSON.parse(localStorage.getItem("favorites")) || [];

if (favorite.lenght === 0) {
    favoriteContainer.textContent = "You haven't saved any palettes yet!";
}