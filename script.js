const container = document.getElementById("recipeContainer");
const loader = document.getElementById("loader");

// 🔥 Fetch recipes
async function fetchRecipes(query = "chicken") {
    try {
        if (loader) loader.style.display = "block";
        container.innerHTML = "";

        let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

        let response = await fetch(url);

        if (!response.ok) throw new Error("Failed to fetch");

        let data = await response.json();

        displayRecipes(data.meals);

    } catch (error) {
        container.innerHTML = "<h3>Something went wrong ⚠️</h3>";
        console.error(error);
    } finally {
        if (loader) loader.style.display = "none";
    }
}

// 🔥 Display recipes
function displayRecipes(meals) {
    container.innerHTML = "";

    if (!meals) {
        container.innerHTML = "<h3>No recipes found 😢</h3>";
        return;
    }

    meals.forEach(meal => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <button onclick="viewRecipe('${meal.idMeal}')">View Recipe</button>
            <button onclick="addToFav('${meal.idMeal}', '${meal.strMeal}', '${meal.strMealThumb}')">❤️</button>
        `;

        container.appendChild(card);
    });
}

// 🔍 Search
function searchRecipe() {
    let input = document.getElementById("searchInput").value.trim();

    if (!input) {
        fetchRecipes();
    } else {
        fetchRecipes(input);
    }
}

// 📖 View Recipe
function viewRecipe(id) {
    window.location.href = `recipe.html?id=${id}`;
}

// ❤️ Add to Favorites (no duplicates)
function addToFav(id, name, img) {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    // ❗ Prevent duplicates
    let exists = favs.some(item => item.id === id);

    if (exists) {
        alert("Already in favorites ❤️");
        return;
    }

    favs.push({ id, name, img });

    localStorage.setItem("favorites", JSON.stringify(favs));

    alert("Added to Favorites ❤️");
}

// 🔗 Go to favorites page
function goToFav() {
    window.location.href = "favorites.html";
}

// 🔍 Filter by category
async function filterCategory() {
    try {
        let category = document.getElementById("category").value;

        if (!category) {
            fetchRecipes();
            return;
        }

        if (loader) loader.style.display = "block";
        container.innerHTML = "";

        let url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`;

        let res = await fetch(url);

        if (!res.ok) throw new Error("Failed to fetch");

        let data = await res.json();

        displayRecipes(data.meals);

    } catch (error) {
        container.innerHTML = "<h3>Error loading category ⚠️</h3>";
        console.error(error);
    } finally {
        if (loader) loader.style.display = "none";
    }
}

// 🚀 Load default recipes
fetchRecipes();