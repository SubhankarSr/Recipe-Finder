// Get ID from URL
const params = new URLSearchParams(window.location.search);
const mealID = params.get("id");

const container = document.getElementById("recipeDetails");
const loader = document.getElementById("loader");

// Fetch recipe details
async function getRecipeDetails() {
    try {
        // ✅ Show loader
        if (loader) loader.style.display = "block";

        // ❗ FIX: Handle missing ID
        if (!mealID) {
            container.innerHTML = "<h2>Invalid recipe 😢</h2>";
            return;
        }

        let url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`;

        let response = await fetch(url);

        // ❗ FIX: Handle network error
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();

        // ❗ FIX: Handle empty response
        if (!data.meals) {
            container.innerHTML = "<h2>Recipe not found 😢</h2>";
            return;
        }

        let meal = data.meals[0];

        showDetails(meal);

    } catch (error) {
        container.innerHTML = "<h2>Something went wrong ⚠️</h2>";
        console.error(error);
    } finally {
        // ✅ Hide loader
        if (loader) loader.style.display = "none";
    }
}

// Show details
function showDetails(meal) {
    let ingredients = "";

    // Loop ingredients
    for (let i = 1; i <= 20; i++) {
        let ing = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];

        if (ing && ing.trim() !== "") {
            ingredients += `<li>${ing} - ${measure || ""}</li>`;
        }
    }

    container.innerHTML = `
        <div class="card">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h2>${meal.strMeal}</h2>

            <h3>Ingredients 🥕</h3>
            <ul>${ingredients}</ul>

            <h3>Instructions 📖</h3>
            <p>${meal.strInstructions}</p>
        </div>
    `;
}

// Run function
getRecipeDetails();