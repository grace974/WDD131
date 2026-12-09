
// ==========================================
// STUDYSPOON - MAIN JAVASCRIPT
// ==========================================


// 1. STARTER RECIPES
// Each recipe is an object stored inside an array.

const starterRecipes = [
    {
        id: 1,
        title: "Cheesy Chicken Quesadilla",
        time: 15,
        equipment: "One-Pan",
        image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=700",
        description: "A quick, cheesy meal that is perfect for busy college days.",
        ingredients: [
            "1 flour tortilla",
            "1/2 cup cooked chicken",
            "1/2 cup shredded cheese",
            "2 tablespoons salsa",
            "1 teaspoon butter"
        ],
        instructions: [
            "Heat a skillet over medium heat.",
            "Place the tortilla in the skillet.",
            "Add chicken, cheese, and salsa to one half.",
            "Fold the tortilla in half.",
            "Cook for 2-3 minutes on each side until golden and crispy.",
            "Cut into triangles and enjoy!"
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 2,
        title: "Microwave Mac and Cheese",
        time: 10,
        equipment: "Microwave",
        image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=700",
        description: "Creamy homemade mac and cheese without needing a stove.",
        ingredients: [
            "1/2 cup elbow macaroni",
            "1/2 cup water",
            "1/4 cup milk",
            "1/2 cup shredded cheddar cheese",
            "Salt and pepper"
        ],
        instructions: [
            "Place macaroni and water in a large microwave-safe bowl.",
            "Microwave for 2 minutes at a time, stirring between intervals, until the pasta is tender.",
            "Carefully drain any extra water.",
            "Stir in milk and shredded cheese.",
            "Microwave for another 30 seconds and stir until creamy.",
            "Season with salt and pepper."
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 3,
        title: "Peanut Butter Banana Toast",
        time: 5,
        equipment: "No-Cook",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
        description: "An inexpensive breakfast or snack that takes only a few minutes.",
        ingredients: [
            "2 slices bread",
            "2 tablespoons peanut butter",
            "1 banana",
            "1 teaspoon honey",
            "A sprinkle of cinnamon"
        ],
        instructions: [
            "Toast the bread if desired.",
            "Spread peanut butter evenly over each slice.",
            "Slice the banana and place it on top.",
            "Drizzle with honey.",
            "Add cinnamon and enjoy!"
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 4,
        title: "Easy Chicken Rice Bowl",
        time: 20,
        equipment: "Microwave",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
        description: "A filling rice bowl that is easy to customize with your favorite toppings.",
        ingredients: [
            "1 cup microwave rice",
            "1/2 cup cooked chicken",
            "1/4 cup shredded cheese",
            "2 tablespoons corn",
            "2 tablespoons salsa"
        ],
        instructions: [
            "Prepare the microwave rice according to the package.",
            "Heat the cooked chicken in the microwave until steaming hot.",
            "Add rice to a bowl.",
            "Top with chicken, cheese, corn, and salsa.",
            "Stir together and enjoy!"
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 5,
        title: "Slow Cooker Taco Soup",
        time: 10,
        equipment: "Slow Cooker",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
        description: "A budget-friendly soup that makes several servings.",
        ingredients: [
            "1 pound ground beef or turkey, browned",
            "1 can black beans, drained",
            "1 can corn, drained",
            "1 can diced tomatoes",
            "1 packet taco seasoning",
            "2 cups broth"
        ],
        instructions: [
            "Brown the ground beef or turkey before adding it to the slow cooker.",
            "Add the beans, corn, tomatoes, taco seasoning, and broth.",
            "Stir everything together.",
            "Cover and cook on low for 4-6 hours or high for 2-3 hours.",
            "Serve with cheese or tortilla chips if desired."
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 6,
        title: "Strawberry Yogurt Parfait",
        time: 5,
        equipment: "No-Cook",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700",
        description: "A refreshing breakfast or snack with fruit and crunchy granola.",
        ingredients: [
            "1 cup vanilla yogurt",
            "1/2 cup fresh strawberries",
            "1/4 cup granola",
            "1 teaspoon honey"
        ],
        instructions: [
            "Wash and slice the strawberries.",
            "Add half the yogurt to a cup or bowl.",
            "Layer strawberries and granola on top.",
            "Add the remaining yogurt.",
            "Finish with honey and enjoy!"
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 7,
        title: "One-Pan Garlic Butter Pasta",
        time: 20,
        equipment: "One-Pan",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
        description: "A simple pasta dinner with garlic, butter, and parmesan.",
        ingredients: [
            "2 cups pasta",
            "2 tablespoons butter",
            "2 cloves garlic, minced",
            "1/4 cup parmesan cheese",
            "2 cups water or broth",
            "Salt and pepper"
        ],
        instructions: [
            "Add pasta and water or broth to a skillet.",
            "Bring to a boil and cook, stirring regularly, until pasta is tender and most liquid is absorbed.",
            "Add butter and garlic.",
            "Stir until the butter melts and garlic is fragrant.",
            "Mix in parmesan cheese.",
            "Season with salt and pepper and serve."
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    },

    {
        id: 8,
        title: "Microwave Breakfast Burrito",
        time: 10,
        equipment: "Microwave",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700",
        description: "A quick breakfast packed with eggs, cheese, and your favorite toppings.",
        ingredients: [
            "1 flour tortilla",
            "2 eggs",
            "2 tablespoons shredded cheese",
            "2 tablespoons salsa",
            "Salt and pepper"
        ],
        instructions: [
            "Beat the eggs in a microwave-safe bowl.",
            "Microwave in 30-second intervals, stirring between intervals, until fully cooked.",
            "Place the cooked eggs in the center of a tortilla.",
            "Add cheese and salsa.",
            "Fold the tortilla into a burrito.",
            "Microwave for 15 seconds if desired and enjoy."
        ],
        cooked: false,
        favorite: false,
        checkedIngredients: []
    }
];


// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const recipeContainer = document.querySelector("#recipeContainer");

const searchInput = document.querySelector("#searchInput");

const timeFilter = document.querySelector("#timeFilter");

const equipmentFilter = document.querySelector("#equipmentFilter");

const statusFilter = document.querySelector("#statusFilter");

const clearFiltersButton = document.querySelector("#clearFilters");

const recipeForm = document.querySelector("#recipeForm");

const mealsCookedCounter = document.querySelector("#mealsCooked");

const favoriteCounter = document.querySelector("#favoriteCount");

const recipeCounter = document.querySelector("#recipeCount");

const formMessage = document.querySelector("#formMessage");

const menuToggle = document.querySelector("#menuToggle");

const navigation = document.querySelector("#navigation");


// ==========================================
// 3. LOAD AND SAVE RECIPES
// ==========================================

const STORAGE_KEY = "studyspoonRecipes";

let recipes = loadRecipes();

function loadRecipes() {
    try {
        const savedRecipes = localStorage.getItem(STORAGE_KEY);

        if (savedRecipes !== null) {
            const parsedRecipes = JSON.parse(savedRecipes);

            if (Array.isArray(parsedRecipes)) {
                return parsedRecipes;
            }
        }
    } catch (error) {
        console.error("Could not load saved recipes:", error);
    }

    return starterRecipes.map(recipe => ({
        ...recipe,
        ingredients: [...recipe.ingredients],
        instructions: [...recipe.instructions],
        checkedIngredients: []
    }));
}


function saveRecipes() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
    } catch (error) {
        console.error("Could not save recipes:", error);
        formMessage.textContent =
            "Your changes could not be saved. Check your browser storage.";
    }
}


// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

// Prevent user-entered text from becoming HTML.

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


// Only allow safe image URLs.

function safeImageURL(url) {
    try {
        const parsedURL = new URL(url);

        if (parsedURL.protocol === "https:" ||
            parsedURL.protocol === "http:") {
            return escapeHTML(parsedURL.href);
        }
    } catch (error) {
        return "";
    }

    return "";
}


// ==========================================
// 5. UPDATE MEAL TRACKER COUNTERS
// ==========================================

function updateCounters() {

    const cookedMeals = recipes.filter(recipe => recipe.cooked).length;

    const favoriteMeals = recipes.filter(recipe => recipe.favorite).length;

    mealsCookedCounter.textContent = cookedMeals;

    favoriteCounter.textContent = favoriteMeals;

    recipeCounter.textContent = recipes.length;
}


// ==========================================
// 6. RENDER RECIPE CARDS
// ==========================================

function renderRecipes(recipeList) {

    recipeContainer.innerHTML = "";

    if (recipeList.length === 0) {

        recipeContainer.innerHTML = `
            <div class="no-results">
                <h3>No recipes found!</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        updateCounters();

        return;
    }


    recipeList.forEach(recipe => {

        const card = document.createElement("article");

        card.className = `recipe-card ${recipe.cooked ? "cooked-card" : ""}`;

        const ingredientsHTML = recipe.ingredients.map((ingredient, index) => {

            const checked = recipe.checkedIngredients?.includes(index);

            return `
                <li>
                    <label>
                        <input
                            type="checkbox"
                            class="ingredient-checkbox"
                            data-id="${recipe.id}"
                            data-index="${index}"
                            ${checked ? "checked" : ""}
                        >
                        <span>${escapeHTML(ingredient)}</span>
                    </label>
                </li>
            `;
        }).join("");


        const instructionsHTML = recipe.instructions.map(instruction => {

            return `<li>${escapeHTML(instruction)}</li>`;

        }).join("");


        const imageURL = safeImageURL(recipe.image || "");

        const imageHTML = imageURL
            ? `<img src="${imageURL}" alt="${escapeHTML(recipe.title)}" class="recipe-image" loading="lazy">`
            : `<div class="recipe-image"></div>`;


        card.innerHTML = `
            ${imageHTML}

            <div class="recipe-content">

                <h3>${escapeHTML(recipe.title)}</h3>

                <div class="recipe-meta">

                    <span class="recipe-tag">
                        ⏱ ${escapeHTML(recipe.time)} Minutes
                    </span>

                    <span class="recipe-tag">
                        ${escapeHTML(recipe.equipment)}
                    </span>

                    ${recipe.cooked
                        ? `<span class="recipe-tag cooked-tag">✓ Cooked</span>`
                        : ""}

                    ${recipe.favorite
                        ? `<span class="recipe-tag favorite-tag">♥ Favorite</span>`
                        : ""}

                </div>

                <p class="recipe-description">
                    ${escapeHTML(recipe.description || "A delicious and easy recipe!")}
                </p>


                <div class="recipe-actions">

                    <button
                        type="button"
                        class="cook-button"
                        data-action="cook"
                        data-id="${recipe.id}">
                        ${recipe.cooked ? "Undo Cooked" : "Mark as Cooked"}
                    </button>

                    <button
                        type="button"
                        class="favorite-button"
                        data-action="favorite"
                        data-id="${recipe.id}">
                        ${recipe.favorite ? "♥ Saved" : "♡ Favorite"}
                    </button>

                    <button
                        type="button"
                        class="details-button"
                        data-action="details"
                        data-id="${recipe.id}"
                        aria-expanded="false">
                        View Recipe
                    </button>

                </div>


                <div class="recipe-details">

                    <h4>Ingredients</h4>

                    <p>Check off ingredients as you cook!</p>

                    <ul class="ingredient-list">
                        ${ingredientsHTML}
                    </ul>


                    <h4>Cooking Instructions</h4>

                    <ol class="instruction-list">
                        ${instructionsHTML}
                    </ol>

                </div>

            </div>
        `;

        recipeContainer.appendChild(card);

    });

    updateCounters();
}


// ==========================================
// 7. SEARCH AND FILTER RECIPES
// ==========================================

function filterRecipes() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    const selectedTime = timeFilter.value;

    const selectedEquipment = equipmentFilter.value;

    const selectedStatus = statusFilter.value;


    const filteredRecipes = recipes.filter(recipe => {

        // Search by recipe name or ingredients.

        const matchesSearch =
            recipe.title.toLowerCase().includes(searchTerm) ||
            recipe.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(searchTerm)
            );


        // Filter by prep time.

        const matchesTime =
            selectedTime === "all" ||
            recipe.time <= Number(selectedTime);


        // Filter by equipment.

        const matchesEquipment =
            selectedEquipment === "all" ||
            recipe.equipment === selectedEquipment;


        // Filter by recipe status.

        let matchesStatus = true;

        if (selectedStatus === "cooked") {
            matchesStatus = recipe.cooked;
        }

        if (selectedStatus === "uncooked") {
            matchesStatus = !recipe.cooked;
        }

        if (selectedStatus === "favorites") {
            matchesStatus = recipe.favorite;
        }


        return matchesSearch &&
               matchesTime &&
               matchesEquipment &&
               matchesStatus;

    });


    renderRecipes(filteredRecipes);
}


// ==========================================
// 8. MARK A RECIPE AS COOKED
// ==========================================

function toggleCooked(recipeId) {

    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) return;

    recipe.cooked = !recipe.cooked;

    saveRecipes();

    filterRecipes();
}


// ==========================================
// 9. ADD OR REMOVE FAVORITES
// ==========================================

function toggleFavorite(recipeId) {

    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) return;

    recipe.favorite = !recipe.favorite;

    saveRecipes();

    filterRecipes();
}


// ==========================================
// 10. EXPAND RECIPE INSTRUCTIONS
// ==========================================

function toggleRecipeDetails(button) {

    const card = button.closest(".recipe-card");

    const details = card.querySelector(".recipe-details");

    details.classList.toggle("expanded");

    const isExpanded = details.classList.contains("expanded");

    button.textContent = isExpanded ? "Hide Recipe" : "View Recipe";

    button.setAttribute("aria-expanded", isExpanded);

}


// ==========================================
// 11. CHECK OFF INGREDIENTS
// ==========================================

function updateIngredient(recipeId, ingredientIndex, isChecked) {

    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) return;

    if (!recipe.checkedIngredients) {
        recipe.checkedIngredients = [];
    }

    if (isChecked) {

        if (!recipe.checkedIngredients.includes(ingredientIndex)) {
            recipe.checkedIngredients.push(ingredientIndex);
        }

    } else {

        recipe.checkedIngredients =
            recipe.checkedIngredients.filter(index =>
                index !== ingredientIndex
            );

    }

    saveRecipes();
}


// ==========================================
// 12. ADD A CUSTOM RECIPE
// ==========================================

function addNewRecipe(event) {

    event.preventDefault();

    const title = document.querySelector("#recipeTitle").value.trim();

    const time = Number(document.querySelector("#recipeTime").value);

    const equipment = document.querySelector("#recipeEquipment").value;

    const image = document.querySelector("#recipeImage").value.trim();

    const ingredientsText =
        document.querySelector("#recipeIngredients").value.trim();

    const instructionsText =
        document.querySelector("#recipeInstructions").value.trim();


    // Make sure all required information is provided.

    if (!title || !time || time < 1 || !equipment ||
        !ingredientsText || !instructionsText) {

        formMessage.textContent =
            "Please complete all required fields.";

        return;
    }


    // Turn the ingredient and instruction text into arrays.

    const ingredients = ingredientsText
        .split(/\n/)
        .map(item => item.trim())
        .filter(item => item.length > 0);


    const instructions = instructionsText
        .split(/\n/)
        .map(item => item.trim())
        .filter(item => item.length > 0);


    if (ingredients.length === 0 || instructions.length === 0) {

        formMessage.textContent =
            "Please enter at least one ingredient and one instruction.";

        return;
    }


    // Create a new recipe object.

    const newRecipe = {

        id: Date.now(),

        title: title,

        time: time,

        equipment: equipment,

        image: safeImageURL(image),

        description: "A custom recipe added to your StudySpoon collection.",

        ingredients: ingredients,

        instructions: instructions,

        cooked: false,

        favorite: false,

        checkedIngredients: []

    };


    // Add the new recipe to the main array.

    recipes.push(newRecipe);


    // Save the updated recipe list.

    saveRecipes();


    // Clear the form.

    recipeForm.reset();


    // Show a success message.

    formMessage.textContent =
        "Your recipe was successfully added to StudySpoon!";


    // Reset filters so the new recipe is visible.

    searchInput.value = "";

    timeFilter.value = "all";

    equipmentFilter.value = "all";

    statusFilter.value = "all";


    // Refresh the recipe cards.

    filterRecipes();


    // Scroll to the recipe collection.

    document.querySelector("#recipes").scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// 13. CLEAR FILTERS
// ==========================================

function clearFilters() {

    searchInput.value = "";

    timeFilter.value = "all";

    equipmentFilter.value = "all";

    statusFilter.value = "all";

    filterRecipes();

}


// ==========================================
// 14. LISTEN FOR USER ACTIONS
// ==========================================

// Search recipes.

searchInput.addEventListener("input", filterRecipes);


// Filter by prep time.

timeFilter.addEventListener("change", filterRecipes);


// Filter by equipment.

equipmentFilter.addEventListener("change", filterRecipes);


// Filter by recipe status.

statusFilter.addEventListener("change", filterRecipes);


// Clear all filters.

clearFiltersButton.addEventListener("click", clearFilters);


// Submit a custom recipe.

recipeForm.addEventListener("submit", addNewRecipe);


// Listen for clicks on recipe card buttons.

recipeContainer.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const recipeId = Number(button.dataset.id);

    const action = button.dataset.action;


    if (action === "cook") {
        toggleCooked(recipeId);
    }

    if (action === "favorite") {
        toggleFavorite(recipeId);
    }

    if (action === "details") {
        toggleRecipeDetails(button);
    }

});


// Listen for ingredient checkbox changes.

recipeContainer.addEventListener("change", event => {

    if (!event.target.matches(".ingredient-checkbox")) return;

    const recipeId = Number(event.target.dataset.id);

    const ingredientIndex = Number(event.target.dataset.index);

    updateIngredient(
        recipeId,
        ingredientIndex,
        event.target.checked
    );

});


// ==========================================
// 15. MOBILE NAVIGATION
// ==========================================

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close mobile navigation after clicking a link.

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// 16. CURRENT YEAR IN FOOTER
// ==========================================

document.querySelector("#currentYear").textContent =
    new Date().getFullYear();


// ==========================================
// 17. START THE WEBSITE
// ==========================================

// Display all starter recipes when the page first loads.

renderRecipes(recipes);
