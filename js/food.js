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

        const foodImg = document.createElement("img");
        foodImg.src = meal.strMealThumb;
        foodImg.alt = meal.strMeal;
        foodImg.classList.add("food-image");

        const foodTitle = document.createElement("h3");
        foodTitle.textContent = meal.strMeal;
        foodTitle.classList.add("food-title");

        const foodCategory = document.createElement("span");
        foodCategory.textContent = `${meal.strArea} ${meal.strCategory}`;
        foodCategory.classList.add("food-category");

        const foodLinks = document.createElement("a");
        foodLinks.href = recipeLink;
        foodLinks.target = "_blank";
        foodLinks.textContent = "Visa Recept";
        foodLinks.classList.add("food-link");

        foodContent.append(foodImg, foodTitle, foodCategory, foodLinks);
    } catch (error) {
        console.error("Fel vid mat-hämtning:", error);
        foodContent.textContent = "Kunde inte ladda dagens recept.";
    }
}

document
    .getElementById("new-recipe-btn")
    .addEventListener("click", getFoodInspiration);

getFoodInspiration();
