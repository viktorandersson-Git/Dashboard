const UNSPLASH_KEY = "iiXPmhkWPyhJ3gzq2KSm-bV9krXVctlDr7Vi78lvNg4";

async function changeBackground() {
    const btn = document.getElementById("change-bg-btn");

    btn.textContent = "Laddar...";

    const url = `https://api.unsplash.com/photos/random?client_id=${UNSPLASH_KEY}&query=nature,wallpapers&orientation=landscape`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const imageUrl = data.urls.regular;

        document.body.style.backgroundImage = `url('${imageUrl}')`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
    } catch (error) {
        console.error("Kunde inte hämta bild:", error);
    } finally {
        btn.textContent = "Slumpa ny bakgrund";
    }
}

changeBackground();

document
    .getElementById("change-bg-btn")
    .addEventListener("click", changeBackground);
