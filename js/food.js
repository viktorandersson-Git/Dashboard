async function getFoodInspiration() {
    const foodContent = document.getElementById("food-content");

    try {
        const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/random.php",
        );
        const data = await response.json();

        const meal = data.meals[0];
        const recipeLink = meal.strSource ? meal.strSource : meal.strYoutube;

        foodContent.textContent = "";

        const imgEl = document.createElement("img");
        imgEl.src = meal.strMealThumb;
        imgEl.alt = meal.strMeal;
        imgEl.classList.add("food-image");

        const titleEl = document.createElement("h3");
        titleEl.textContent = meal.strMeal;
        titleEl.classList.add("food-title");

        const categoryEl = document.createElement("span");
        categoryEl.textContent = `${meal.strArea} ${meal.strCategory}`;
        categoryEl.classList.add("food-category");

        const linkEl = document.createElement("a");
        linkEl.href = recipeLink;
        linkEl.target = "_blank";
        linkEl.textContent = "Visa Recept";
        linkEl.classList.add("food-link");

        foodContent.append(imgEl, titleEl, categoryEl, linkEl);
    } catch (error) {
        console.error("Fel vid mat-hämtning:", error);
        foodContent.textContent = "Kunde inte ladda dagens recept. 😢";
    }
}

document
    .getElementById("new-recipe-btn")
    .addEventListener("click", getFoodInspiration);

getFoodInspiration();
