/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
// LOADING SPINNER
function addLoadingSpinner(element) {
  element.innerHTML = `<div class="flex items-center justify-center py-12">
  <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
  </div>`;
}

function removeLoadingSpinner(element) {
  element.innerHTML = null;
}
// LOADING SPINNER

// ========================================

// EMPTY STATE MESSAGE
function addEmptyStateMessage(element) {
  element.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
}

function removeEmptyStateMessage(element) {
  element.innerHTML = null;
}

function addEmptyStateMessageToProduct(element) {
  element.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-box-open text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No products to display</p>
    <p class="text-gray-400 text-sm mt-2">Search for a product or browse by category</p>
</div>`;
}
// EMPTY STATE MESSAGE

// LOADING OVERLAY
let appLoadingOverlay = document.getElementById("app-loading-overlay");

function appLoadingPage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      appLoadingOverlay.classList.add("loading");
      resolve();
    }, 800);
  });
}

async function runApp() {
  appLoadingOverlay.classList.remove("loading");

  await appLoadingPage();
}

runApp();
// LOADING OVERLAY

// ===========================================

let currentRecipe = "chicken";
let currentArea = "All Recipes";
let recipesCount = document.getElementById("recipes-count");

// RECIPES CARD LOGIC AND RECIPES TYPE
let recipesGrid = document.getElementById("recipes-grid");
let recipeCards;

let header = document.getElementById("header");
let searchFiltersSection = document.getElementById("search-filters-section");
let mealCategoriesSection = document.getElementById("meal-categories-section");
let allRecipesSection = document.getElementById("all-recipes-section");
let mealDetails = document.getElementById("meal-details");

function displayRecipe(recipesData, area = "All Recipes") {
  if (area === "All Recipes") {
    for (var i = 0; i < recipesData.length; i++) {
      recipesGrid.innerHTML += `<div
                    class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="${recipesData[i].id}"
                  >
                    <div class="relative h-48 overflow-hidden">
                      <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${recipesData[i].thumbnail}"
                        alt="${recipesData[i].name} Casserole"
                        loading="lazy"
                      />
                      <div class="absolute bottom-3 left-3 flex gap-2">
                        <span
                          class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                        >
                          ${recipesData[i].category}
                        </span>
                        <span
                          class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                        >
                          ${recipesData[i].area}
                        </span>
                      </div>
                    </div>
                    <div class="p-4">
                      <h3
                        class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                      >
                        ${recipesData[i].name}
                      </h3>
                      <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${recipesData[i].instructions[0]}
                      </p>
                      <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                          <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                          ${recipesData[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                          <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                          ${recipesData[i].area}
                        </span>
                      </div>
                    </div>
                  </div>`;
    }
  } else {
    for (var i = 0; i < recipesData.length; i++) {
      if (recipesData[i].area.toLowerCase() === area.toLowerCase()) {
        recipesGrid.innerHTML += `<div
                    class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="${recipesData[i].id}"
                  >
                    <div class="relative h-48 overflow-hidden">
                      <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${recipesData[i].thumbnail}"
                        alt="${recipesData[i].name} Casserole"
                        loading="lazy"
                      />
                      <div class="absolute bottom-3 left-3 flex gap-2">
                        <span
                          class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                        >
                          ${recipesData[i].category}
                        </span>
                        <span
                          class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                        >
                          ${recipesData[i].area}
                        </span>
                      </div>
                    </div>
                    <div class="p-4">
                      <h3
                        class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                      >
                        ${recipesData[i].name}
                      </h3>
                      <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${recipesData[i].instructions[0]}
                      </p>
                      <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                          <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                          ${recipesData[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                          <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                          ${recipesData[i].area}
                        </span>
                      </div>
                    </div>
                  </div>`;
      }
    }
  }

  recipeCards = recipesGrid.querySelectorAll(".recipe-card");

  recipesCount.innerHTML =
    currentArea !== "All Recipes"
      ? `Showing ${recipeCards.length} ${currentArea} ${currentRecipe} recipes`
      : `Showing ${recipeCards.length} ${currentRecipe} recipes`;
}

async function getRecipes(recipesType, area = "All Recipes") {
  removeEmptyStateMessage(recipesGrid);
  addLoadingSpinner(recipesGrid);

  let recipesRespone = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${recipesType}&page=1&limit=25`,
  );

  if (recipesRespone.ok) {
    let recipesData = await recipesRespone.json();

    removeLoadingSpinner(recipesGrid);

    displayRecipe(recipesData.results, area);

    recipeCards = recipesGrid.querySelectorAll(".recipe-card");

    changeView(recipeCards);

    showCardDetails(recipeCards, recipesData.results);
  }

  if (recipesGrid.innerHTML === "") {
    addEmptyStateMessage(recipesGrid);
  }
}

getRecipes(currentRecipe, currentArea);
// RECIPES CARD LOGIC AND RECIPES TYPE

// =================================================

//  BROWSE BY MEAL TYPE LOGIC BTNS
let categoryCard = document.querySelectorAll(".category-card");

for (let i = 0; i < categoryCard.length; i++) {
  categoryCard[i].addEventListener("click", (e) => {
    const recipeType = e.currentTarget
      .getAttribute("data-category")
      .toLowerCase();

    recipesGrid.innerHTML = null;

    getRecipes(recipeType, currentArea);
    currentRecipe = recipeType;
  });
}
//  BROWSE BY MEAL TYPE LOGIC BTNS

// ==================================================

// RECIPES AREAS LOGIC
function displayAreasOfMeals(areaMealsData) {
  let areaFilter = document.getElementById("area-filter");

  for (let i = 0; i < 10; i++) {
    areaFilter.innerHTML += `<button
              class="area-filter-btn px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all bg-gray-100 text-gray-700"
            >
              ${areaMealsData[i].name}
            </button>`;
  }

  let areaFilterBtn = areaFilter.querySelectorAll(".area-filter-btn");

  for (let i = 0; i < areaFilterBtn.length; i++) {
    areaFilterBtn[i].addEventListener("click", (e) => {
      for (let j = 0; j < areaFilterBtn.length; j++) {
        if (
          areaFilterBtn[j].getAttribute("class") ===
          "area-filter-btn px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 hover:text-white transition-all bg-emerald-600 text-white"
        ) {
          areaFilterBtn[j].setAttribute(
            "class",
            "area-filter-btn px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all bg-gray-100 text-gray-700",
          );
          break;
        }
      }

      e.target.setAttribute(
        "class",
        "area-filter-btn px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 hover:text-white transition-all bg-emerald-600 text-white",
      );

      recipesGrid.innerHTML = null;

      currentArea = e.currentTarget.innerHTML.trim();

      getRecipes(currentRecipe, currentArea);
    });
  }
}

async function getAreas() {
  let areasResponse = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
  );

  if (areasResponse.ok) {
    let areasData = await areasResponse.json();

    displayAreasOfMeals(areasData.results);
  }
}
getAreas();
// RECIPES AREAS LOGIC

// =================================================

// CHANGE VIEW
function changeView(recipeCards) {
  let gridViewBtn = document.getElementById("grid-view-btn");
  let listViewBtn = document.getElementById("list-view-btn");

  const gridStyleView = [
    "grid grid-cols-4 gap-5",
    "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group",
    "relative overflow-hidden h-48",
    "w-full object-cover group-hover:scale-110 transition-transform duration-500 h-full",
    "absolute bottom-3 left-3 flex gap-2",
  ];
  const listStyleView = [
    "grid grid-cols-2 gap-4",
    "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-row h-40",
    "relative overflow-hidden w-48 h-full",
    "w-full object-cover group-hover:scale-110 transition-transform duration-500 h-full",
    "absolute bottom-3 left-3 flex gap-2 hidden",
  ];

  gridViewBtn.addEventListener("click", (e) => {
    recipesGrid.setAttribute("class", gridStyleView[0]);
    e.currentTarget.setAttribute(
      "class",
      "px-3 py-1.5 rounded-md bg-white shadow-sm",
    );
    listViewBtn.setAttribute("class", "px-3 py-1.5");

    for (let i = 0; i < recipeCards.length; i++) {
      recipeCards[i].setAttribute("class", gridStyleView[1]);

      recipeCards[i]
        .querySelector(".relative")
        .setAttribute("class", gridStyleView[2]);
      recipeCards[i]
        .querySelector("img")
        .setAttribute("class", gridStyleView[3]);
      recipeCards[i]
        .querySelector(".absolute")
        .setAttribute("class", gridStyleView[4]);
    }
  });

  listViewBtn.addEventListener("click", (e) => {
    recipesGrid.setAttribute("class", listStyleView[0]);
    e.currentTarget.setAttribute("class", "px-3 py-1.5 bg-white shadow-sm");
    gridViewBtn.setAttribute("class", "px-3 py-1.5 rounded-md");

    for (let i = 0; i < recipeCards.length; i++) {
      recipeCards[i].setAttribute("class", listStyleView[1]);

      recipeCards[i]
        .querySelector(".relative")
        .setAttribute("class", listStyleView[2]);
      recipeCards[i]
        .querySelector("img")
        .setAttribute("class", listStyleView[3]);
      recipeCards[i]
        .querySelector(".absolute")
        .setAttribute("class", listStyleView[4]);
    }
  });
}
// CHANGE VIEW

// ==============================================

// SHOW CARDS DETAILS
function showCardDetails(card, details) {
  for (let i = 0; i < card.length; i++) {
    card[i].addEventListener("click", (e) => {
      for (let j = 0; j < details.length; j++) {
        if (e.currentTarget.getAttribute("data-meal-id") === details[j].id) {
          mealDetails.innerHTML = `<div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${details[j].thumbnail}"
                alt="${details[j].name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${details[j].category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${details[j].area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >Casserole</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${details[j].name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="52772"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${details[j].ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3" id="ingredients">
                  
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4" id="instructions">
                  
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${details[j].youtube}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">485</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">42g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">52g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">8g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">4g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">12g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

          addIngredients(details[j].ingredients);

          addInstructions(details[j].instructions);

          goToDetailOfMeal();

          backToMealBtn("back-to-meals-btn");

          handleModalBtns(details[j].name, details[j].thumbnail);
        }
      }
    });
  }
}

function handleModalBtns(mealName, mealImg) {
  let logMealBtn = document.getElementById("log-meal-btn");
  let logMealModal = document.getElementById("log-meal-modal");
  let cancelLogModal = document.getElementById("cancel-log-meal");

  logMealBtn.addEventListener("click", () => {
    logMealModal.classList.remove("hidden");

    document.getElementById("meal-image").setAttribute("src", mealImg);
    document.getElementById("meal-name").innerHTML = mealName;

    let mealServings = document.getElementById("meal-servings");
    let decreaseServings = document.getElementById("decrease-servings");
    let increaseServings = document.getElementById("increase-servings");

    let currentValue = +mealServings.value;
    let step = +mealServings.step;

    decreaseServings.addEventListener("click", () => {
      if (currentValue === +mealServings.getAttribute("min")) {
        return;
      }

      mealServings.setAttribute("value", (currentValue - step).toFixed(1));

      currentValue -= step;
    });

    increaseServings.addEventListener("click", () => {
      if (currentValue === +mealServings.getAttribute("max")) {
        return;
      }

      mealServings.setAttribute("value", (currentValue + step).toFixed(1));

      currentValue += step;
    });

    cancelLogModal.addEventListener("click", () => {
      logMealModal.classList.add("hidden");
      mealServings.setAttribute(
        "value",
        (mealServings.getAttribute("min") * 2).toFixed(1),
      );

      currentValue = 1;
    });
  });
}

function backToMealBtn(id) {
  document.getElementById(id).addEventListener("click", () => {
    searchFiltersSection.classList.remove("hidden");
    mealCategoriesSection.classList.remove("hidden");
    allRecipesSection.classList.remove("hidden");
    mealDetails.classList.add("hidden");
    scrollTo({ top: 0 });
  });
}

function goToDetailOfMeal() {
  searchFiltersSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  mealDetails.classList.remove("hidden");
  scrollTo({ top: 0 });
}

function addIngredients(ingredients) {
  for (let i = 0; i < ingredients.length; i++) {
    document.getElementById("ingredients").innerHTML += `<div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${ingredients[i].measure}</span> ${ingredients[i].ingredient}
                    </span>
                  </div>`;
  }
}

function addInstructions(instructions) {
  for (let k = 0; k < instructions.length; k++) {
    document.getElementById("instructions").innerHTML += `<div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${k + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${instructions[k]}
                    </p>
                  </div>`;
  }
}
// SHOW CARDS DETAILS

// ==============================================

// SEARCH BAR
let searchInput = document.getElementById("search-input");

function addRecipeData(recipeData) {
  recipesGrid.innerHTML += `<div
                    class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="${recipeData.id}"
                  >
                    <div class="relative h-48 overflow-hidden">
                      <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${recipeData.thumbnail}"
                        alt="${recipeData.name} Casserole"
                        loading="lazy"
                      />
                      <div class="absolute bottom-3 left-3 flex gap-2">
                        <span
                          class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                        >
                          ${recipeData.category}
                        </span>
                        <span
                          class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                        >
                          ${recipeData.area}
                        </span>
                      </div>
                    </div>
                    <div class="p-4">
                      <h3
                        class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                      >
                        ${recipeData.name}
                      </h3>
                      <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${recipeData.instructions[0]}
                      </p>
                      <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                          <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                          ${recipeData.category}
                        </span>
                        <span class="font-semibold text-gray-500">
                          <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                          ${recipeData.area}
                        </span>
                      </div>
                    </div>
                  </div>`;
}

searchInput.addEventListener("input", async () => {
  removeEmptyStateMessage(recipesGrid);
  addLoadingSpinner(recipesGrid);

  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/search?q=${searchInput.value.trim()}&page=1&limit=25`,
  );

  if (response.ok) {
    let data = await response.json();

    let results = data.results;

    removeLoadingSpinner(recipesGrid);

    for (let i = 0; i < results.length; i++) {
      addRecipeData(results[i]);
    }

    recipeCards = recipesGrid.querySelectorAll(".recipe-card");

    changeView(recipeCards);

    showCardDetails(recipeCards, results);

    if (recipesGrid.innerHTML === "") {
      addEmptyStateMessage(recipesGrid);
    }
  }
});

// SEARCH BAR

// =============================================

// SEARCH PRODUCT LOGIC
let productGrid = document.getElementById("products-grid");
let productSearchInput = document.getElementById("product-search-input");
let searchProductBtn = document.getElementById("search-product-btn");
let productCounter = document.getElementById("products-count");

let barcodeInput = document.getElementById("barcode-input");
let barcodeBtn = document.getElementById("lookup-barcode-btn");

addEmptyStateMessageToProduct(productGrid);

searchProductBtn.addEventListener("click", async () => {
  if (productSearchInput.value) {
    removeEmptyStateMessage(productGrid);
    addLoadingSpinner(productGrid);

    barcodeInput.value = null;

    let responseOfProductApi = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${productSearchInput.value
        .trim()
        .toLowerCase()}&page=1&limit=24`,
    );

    if (responseOfProductApi.ok) {
      let dataOfProducts = await responseOfProductApi.json();

      let results = dataOfProducts.results;

      removeLoadingSpinner(productGrid);

      for (let i = 0; i < results.length; i++) {
        productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results[i].barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results[i].image}"
                    alt="${results[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results[i].nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
      }
      // -----------------------------
      detailsOfProduct(".product-card", results);
      // -----------------------------
      if (!productGrid.innerHTML) {
        addEmptyStateMessageToProduct(productGrid);
      }

      productCounter.innerHTML = `Found ${results.length} products for "${productSearchInput.value}"`;

      nutriScoreFilteration(
        `https://nutriplan-api.vercel.app/api/products/search?q=${productSearchInput.value
          .trim()
          .toLowerCase()}&page=1&limit=24`,
      );
    } else {
      addEmptyStateMessageToProduct(productGrid);
    }
  }
});

productSearchInput.addEventListener("keyup", async (e) => {
  if (e.key === "Enter" && productSearchInput.value) {
    removeEmptyStateMessage(productGrid);
    addLoadingSpinner(productGrid);

    barcodeInput.value = null;

    let responseOfProductApi = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${productSearchInput.value
        .trim()
        .toLowerCase()}&page=1&limit=24`,
    );

    if (responseOfProductApi.ok) {
      let dataOfProducts = await responseOfProductApi.json();

      let results = dataOfProducts.results;

      removeLoadingSpinner(productGrid);

      for (let i = 0; i < results.length; i++) {
        productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results[i].barcode}"
                
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results[i].image}"
                    alt="${results[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results[i].nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
      }

      // -----------------------------
      detailsOfProduct(".product-card", results);
      // -----------------------------

      if (!productGrid.innerHTML) {
        addEmptyStateMessageToProduct(productGrid);
      }

      productCounter.innerHTML = `Found ${results.length} products for "${productSearchInput.value}"`;

      nutriScoreFilteration(
        `https://nutriplan-api.vercel.app/api/products/search?q=${productSearchInput.value
          .trim()
          .toLowerCase()}&page=1&limit=24`,
      );
    } else {
      addEmptyStateMessageToProduct(productGrid);
    }
  }
});

barcodeBtn.addEventListener("click", async () => {
  removeEmptyStateMessage(productGrid);
  addLoadingSpinner(productGrid);

  productSearchInput.value = null;

  let responseOfProductApi = await fetch(
    `https://nutriplan-api.vercel.app/api/products/barcode/${barcodeInput.value.trim()}`,
  );

  if (responseOfProductApi.ok) {
    let dataOfProduct = await responseOfProductApi.json();

    let results = dataOfProduct.result;

    removeLoadingSpinner(productGrid);

    productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results.barcode}"
                
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results.image}"
                    alt="${results.name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results.nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results.novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results.nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results.nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results.nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results.nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;

    // -----------------------------
    detailsOfProductFromBarcode(".product-card", results);
    // -----------------------------

    if (!productGrid.innerHTML) {
      addEmptyStateMessageToProduct(productGrid);
    }

    productCounter.innerHTML = `Found product: ${results.name}`;
  } else {
    addEmptyStateMessageToProduct(productGrid);
    document.getElementById("product-not-found").classList.remove("hidden");

    productCounter.innerHTML = `No product found with barcode: ${barcodeInput.value.trim()}`;

    setTimeout(() => {
      document.getElementById("product-not-found").classList.add("hidden");
    }, 5000);
  }
});

barcodeInput.addEventListener("keyup", async (e) => {
  if (e.key === "Enter") {
    removeEmptyStateMessage(productGrid);
    addLoadingSpinner(productGrid);

    productSearchInput.value = null;

    let responseOfProductApi = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcodeInput.value.trim()}`,
    );

    if (responseOfProductApi.ok) {
      let dataOfProduct = await responseOfProductApi.json();

      let results = dataOfProduct.result;

      removeLoadingSpinner(productGrid);

      productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results.barcode}"
                
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results.image}"
                    alt="${results.name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results.nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results.novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results.nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results.nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results.nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results.nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;

      // -----------------------------
      detailsOfProductFromBarcode(".product-card", results);
      // -----------------------------

      if (!productGrid.innerHTML) {
        addEmptyStateMessageToProduct(productGrid);
      }

      productCounter.innerHTML = `Found product: ${results.name}`;
    } else {
      addEmptyStateMessageToProduct(productGrid);
      document.getElementById("product-not-found").classList.remove("hidden");

      productCounter.innerHTML = `No product found with barcode: ${barcodeInput.value.trim()}`;

      setTimeout(() => {
        document.getElementById("product-not-found").classList.add("hidden");
      }, 5000);
    }
  }
});
// SEARCH PRODUCT LOGIC

// ==========================================

// PRODUCT CATEGORIES LOGIC
let productCategories = document.querySelectorAll(".product-category-btn");

for (let i = 0; i < productCategories.length; i++) {
  productCategories[i].addEventListener("click", async () => {
    removeEmptyStateMessage(productGrid);
    addLoadingSpinner(productGrid);

    let responseOfCategoryProductApi = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${productCategories[
        i
      ].textContent
        .trim()
        .toLowerCase()}`,
    );

    if (responseOfCategoryProductApi.ok) {
      let dataOfProducts = await responseOfCategoryProductApi.json();

      let results = dataOfProducts.results;

      productSearchInput.value = null;
      barcodeInput.value = null;

      removeLoadingSpinner(productGrid);

      for (let i = 0; i < results.length; i++) {
        productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results[i].barcode}"
                
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results[i].image}"
                    alt="${results[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results[i].nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
      }

      // -----------------------------
      detailsOfProduct(".product-card", results);
      // -----------------------------

      if (!productGrid.innerHTML) {
        addEmptyStateMessageToProduct(productGrid);
      }

      productCounter.innerHTML = `Found ${
        results.length
      } products in ${productCategories[i].textContent.trim().toLowerCase()}`;

      nutriScoreFilteration(
        `https://nutriplan-api.vercel.app/api/products/category/${productCategories[
          i
        ].textContent
          .trim()
          .toLowerCase()}`,
      );
    }
  });
}
// PRODUCT CATEGORIES LOGIC

// =========================================

// SHOW PRODUCT DETAILS FEATURE
function showProductDetails(productDetails) {
  // Appeare form when click on product
  let productDetailModal = document.getElementById("product-detail-modal");

  // Show product details on form
  productDetailModal.innerHTML = `<div
        class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
      >
        <div class="p-6">
          <!-- Header -->
          <div class="flex items-start gap-6 mb-6">
            <div
              class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
            >
              <img
                src="${productDetails.image}"
                alt="${productDetails.name}"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="flex-1">
              <p class="text-sm text-emerald-600 font-semibold mb-1">${productDetails.brand}</p>
              <h2 class="text-2xl font-bold text-gray-900 mb-2" id="product-name">${productDetails.name}</h2>
              <p class="text-sm text-gray-500 mb-3">1 kg</p>

              <div class="flex items-center gap-3">
                <div
                  class="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style="background-color: #e63e1120"
                >
                  <span
                    class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                    style="background-color: #e63e11"
                  >
                    ${productDetails.nutritionGrade.toUpperCase()}
                  </span>
                  <div>
                    <p class="text-xs font-bold" style="color: #e63e11">
                      ${productDetails.novaGroup}
                    </p>
                    <p class="text-[10px] text-gray-600">Bad</p>
                  </div>
                </div>

                <div
                  class="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style="background-color: #e63e1120"
                >
                  <span
                    class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style="background-color: #e63e11"
                  >
                    ${productDetails.novaGroup}
                  </span>
                  <div>
                    <p class="text-xs font-bold" style="color: #e63e11">NOVA</p>
                    <p class="text-[10px] text-gray-600">Ultra-processed</p>
                  </div>
                </div>
              </div>
            </div>
            <button
              class="close-product-modal text-gray-400 hover:text-gray-600"
            >
              <i class="text-2xl" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-xmark"
                  data-prefix="fas"
                  data-icon="xmark"
                  role="img"
                  viewBox="0 0 384 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"
                  ></path></svg
              ></i>
            </button>
          </div>

          <!-- Nutrition Facts -->
          <div
            class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200"
          >
            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i class="text-emerald-600" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-chart-pie"
                  data-prefix="fas"
                  data-icon="chart-pie"
                  role="img"
                  viewBox="0 0 576 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"
                  ></path></svg
              ></i>
              Nutrition Facts
              <span class="text-sm font-normal text-gray-500">(per 100g)</span>
            </h3>

            <div class="text-center mb-4 pb-4 border-b border-emerald-200">
              <p class="text-4xl font-bold text-gray-900" id="product-calories">539</p>
              <p class="text-sm text-gray-500">Calories</p>
            </div>

            <div class="grid grid-cols-4 gap-4">
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-emerald-500 h-2 rounded-full"
                    style="width: 12.6%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-emerald-600" id="product-protein">6.3g</p>
                <p class="text-xs text-gray-500">Protein</p>
              </div>
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-blue-500 h-2 rounded-full"
                    style="width: 57.49999999999999%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-blue-600" id="product-carbs">57.5g</p>
                <p class="text-xs text-gray-500">Carbs</p>
              </div>
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-purple-500 h-2 rounded-full"
                    style="width: 47.53846153846153%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-purple-600" id="product-fat">30.9g</p>
                <p class="text-xs text-gray-500">Fat</p>
              </div>
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-orange-500 h-2 rounded-full"
                    style="width: 100%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-orange-600">56.3g</p>
                <p class="text-xs text-gray-500">Sugar</p>
              </div>
            </div>

            <div
              class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200"
            >
              <div class="text-center">
                <p class="text-sm font-semibold text-gray-900">10.6g</p>
                <p class="text-xs text-gray-500">Saturated Fat</p>
              </div>
              <div class="text-center">
                <p class="text-sm font-semibold text-gray-900">0.0g</p>
                <p class="text-xs text-gray-500">Fiber</p>
              </div>
              <div class="text-center">
                <p class="text-sm font-semibold text-gray-900">0.11g</p>
                <p class="text-xs text-gray-500">Salt</p>
              </div>
            </div>
          </div>

          <!-- Additional Info -->

          <div class="bg-gray-50 rounded-xl p-5 mb-6">
            <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <i class="text-gray-600" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-list"
                  data-prefix="fas"
                  data-icon="list"
                  role="img"
                  viewBox="0 0 512 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"
                  ></path></svg
              ></i>
              Ingredients
            </h3>
            <p class="text-sm text-gray-600 leading-relaxed">
              Sucre, huile de palme, NOISETTES 13%, LAIT écrémé en poudre 8,7%,
              cacao maigre 7,4%, émulsifiants: lécithines [SOJA]; vanilline.
              Sans gluten
            </p>
          </div>

          <div class="bg-red-50 rounded-xl p-5 mb-6 border border-red-200">
            <h3 class="font-bold text-red-700 mb-2 flex items-center gap-2">
              <i data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-triangle-exclamation"
                  data-prefix="fas"
                  data-icon="triangle-exclamation"
                  role="img"
                  viewBox="0 0 512 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z"
                  ></path></svg
              ></i>
              Allergens
            </h3>
            <p class="text-sm text-red-600">en:milk,en:nuts,en:soybeans</p>
          </div>

          <!-- Actions -->
          <div class="flex gap-3">
            <button
              class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
              data-barcode="3017620425035"
            >
              <i class="mr-2" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-plus"
                  data-prefix="fas"
                  data-icon="plus"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                  ></path></svg></i
              >Log This Food
            </button>
            <button
              class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>`;

  productDetailModal.classList.remove("hidden");
  // form cancelation
  let xBtns = productDetailModal.querySelectorAll("button.close-product-modal");

  for (let i = 0; i < xBtns.length; i++) {
    xBtns[i].addEventListener("click", () => {
      productDetailModal.classList.add("hidden");
    });
  }

  // Add product btn
  let addProductBtn = productDetailModal.querySelector(".add-product-to-log");

  addProductBtn.addEventListener("click", () => {
    let itemLogedMessage = document.getElementById("item-loged-message");

    itemLogedMessage.classList.remove("hidden");
    itemLogedMessage.innerHTML = `${productDetails.name} logged to your daily intake! 📝`
    productDetailModal.classList.add("hidden");

    setTimeout(() => {
      itemLogedMessage.classList.add("hidden");
    }, 2000)

    addProduct()
  })
}

function detailsOfProduct(productId, results) {
  let productCards = document.querySelectorAll(productId);

  for (let i = 0; i < productCards.length; i++) {
    productCards[i].addEventListener("click", () => {
      showProductDetails(results[i]);
    });
  }
}

function detailsOfProductFromBarcode(productId, results) {
  let productCards = document.querySelectorAll(productId);

  for (let i = 0; i < productCards.length; i++) {
    productCards[i].addEventListener("click", () => {
      showProductDetails(results);
    });
  }
}
// SHOW PRODUCT DETAILS FEATURE

// ============================================

// NUTRI SCORE FILTERATION

function nutriScoreFilteration(from) {
  let nutriScoresFilter = document.querySelectorAll(".nutri-score-filter");

  for (let i = 0; i < nutriScoresFilter.length; i++) {
    nutriScoresFilter[i].addEventListener("click", async (e) => {
      if (e.currentTarget.getAttribute("data-grade")) {
        let counter = 0;
        removeEmptyStateMessage(productGrid);
        addLoadingSpinner(productGrid);

        let responseOfProductApi = await fetch(from);

        if (responseOfProductApi.ok) {
          let dataOfProducts = await responseOfProductApi.json();

          let results = dataOfProducts.results;

          removeLoadingSpinner(productGrid);

          for (let i = 0; i < results.length; i++) {
            if (
              results[i].nutritionGrade.toLowerCase() ===
              e.target.getAttribute("data-grade").toLowerCase()
            ) {
              productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results[i].barcode}"
                
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results[i].image}"
                    alt="${results[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results[i].nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
              counter++;
            }
          }

          // -----------------------------
          detailsOfProduct(".product-card", results);
          // -----------------------------

          if (!productGrid.innerHTML) {
            addEmptyStateMessageToProduct(productGrid);
            faildSearchProductsMessage();
          }

          productCounter.innerHTML = `Found ${counter} products for "${productSearchInput.value}"`;
        } else {
          addEmptyStateMessageToProduct(productGrid);
          faildSearchProductsMessage();
        }
      } else {
        let counter = 0;
        removeEmptyStateMessage(productGrid);
        addLoadingSpinner(productGrid);

        let responseOfProductApi = await fetch(from);

        if (responseOfProductApi.ok) {
          let dataOfProducts = await responseOfProductApi.json();

          let results = dataOfProducts.results;

          removeLoadingSpinner(productGrid);

          for (let i = 0; i < results.length; i++) {
            productGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${results[i].barcode}"
                
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${results[i].image}"
                    alt="${results[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${results[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${results[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${results[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${results[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${results[i].nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${results[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${results[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${results[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${results[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
            counter++;
          }

          // -----------------------------
          detailsOfProduct(".product-card", results);
          // -----------------------------

          if (!productGrid.innerHTML) {
            addEmptyStateMessageToProduct(productGrid);
            faildSearchProductsMessage();
          }

          productCounter.innerHTML = `Found ${counter} products for "${productSearchInput.value}"`;
        } else {
          addEmptyStateMessageToProduct(productGrid);
          faildSearchProductsMessage();
        }
      }
    });
  }
}

function faildSearchProductsMessage() {
  document.getElementById("faild-search-products").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("faild-search-products").classList.add("hidden");
  }, 5000);
}

// NUTRI SCORE FILTERATION

// ==============================================

// FOODLOG BUTTONS(BROWSE && SCAN)
let browseRecipes = document.getElementById("browse-recipes");
let scanProduct = document.getElementById("scan-product");

browseRecipes.addEventListener("click", () => {
  runApp();

  navLinks[0].setAttribute(
    "class",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all bg-emerald-50 text-emerald-700",
  );

  for (let i = 1; i < navLinks.length; i++) {
    navLinks[i].setAttribute(
      "class",
      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-gray-600 hover:bg-gray-50",
    );
  }

  header.querySelector("h1").innerHTML = "Meals & Recipes";
  header.querySelector("p").innerHTML =
    "Discover delicious and nutritious recipes tailored for you";

  searchFiltersSection.classList.remove("hidden");
  mealCategoriesSection.classList.remove("hidden");
  allRecipesSection.classList.remove("hidden");
  mealDetails.classList.add("hidden");

  foodlogSection.classList.add("hidden");
});

scanProduct.addEventListener("click", () => {
  runApp();

  navLinks[1].setAttribute(
    "class",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all bg-emerald-50 text-emerald-700",
  );

  for (let i = 0; i < navLinks.length; i++) {
    if (i === 1) continue;

    navLinks[i].setAttribute(
      "class",
      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-gray-600 hover:bg-gray-50",
    );
  }

  header.querySelector("h1").innerHTML = "Product Scanner";
  header.querySelector("p").innerHTML =
    "Search packaged foods by name or barcode";

  productSection.classList.remove("hidden");
  foodlogSection.classList.add("hidden");
});
// FOODLOG BUTTONS(BROWSE && SCAN)

// ================================================

// SIDEBAR TRANSPORT
let sideBar = document.getElementById("sidebar");
let navLinks = sideBar.querySelectorAll(".nav-link");

let productSection = document.getElementById("products-section");
let foodlogSection = document.getElementById("foodlog-section");

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", (e) => {
    e.currentTarget.setAttribute(
      "class",
      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all bg-emerald-50 text-emerald-700",
    );
    for (let j = 0; j < navLinks.length; j++) {
      if (j === i) continue;
      navLinks[j].setAttribute(
        "class",
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-gray-600 hover:bg-gray-50",
      );
    }

    switch (e.currentTarget.getAttribute("data-location")) {
      case "meal": {
        scrollTo({ top: 0 });
        productSearchInput.value = null;
        barcodeInput.value = null;
        header.querySelector("h1").innerHTML = "Meals & Recipes";
        header.querySelector("p").innerHTML =
          "Discover delicious and nutritious recipes tailored for you";

        searchFiltersSection.classList.remove("hidden");
        mealCategoriesSection.classList.remove("hidden");
        allRecipesSection.classList.remove("hidden");
        mealDetails.classList.add("hidden");

        productSection.classList.add("hidden");
        foodlogSection.classList.add("hidden");

        break;
      }

      case "product": {
        scrollTo({ top: 0 });
        productSearchInput.value = null;
        barcodeInput.value = null;
        header.querySelector("h1").innerHTML = "Product Scanner";
        header.querySelector("p").innerHTML =
          "Search packaged foods by name or barcode";

        searchFiltersSection.classList.add("hidden");
        mealCategoriesSection.classList.add("hidden");
        allRecipesSection.classList.add("hidden");
        mealDetails.classList.add("hidden");

        productSection.classList.remove("hidden");
        foodlogSection.classList.add("hidden");

        break;
      }

      case "food": {
        scrollTo({ top: 0 });
        productSearchInput.value = null;
        barcodeInput.value = null;
        header.querySelector("h1").innerHTML = "Food Log";
        header.querySelector("p").innerHTML =
          "Track your daily nutrition and food intake";

        searchFiltersSection.classList.add("hidden");
        mealCategoriesSection.classList.add("hidden");
        allRecipesSection.classList.add("hidden");
        mealDetails.classList.add("hidden");

        productSection.classList.add("hidden");
        foodlogSection.classList.remove("hidden");

        break;
      }
    }
  });
}
// SIDEBAR TRANSPORT

// ==========================================

// WEEK DETAILS PART
let weekDetails = document.getElementById("week-details");
const date = new Date();

function getDayOfThisWeek(day) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const map = {
    6: 6,
    "-1": 6,
    5: 5,
    "-2": 5,
    4: 4,
    "-3": 4,
    3: 3,
    "-4": 3,
    2: 2,
    "-5": 2,
    1: 1,
    "-6": 1,
    0: 0,
  };
  return days[map[day]];
}

function getFormattedTodayDate() {
  const today = new Date();

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const dayName = days[today.getDay()];
  const monthName = months[today.getMonth()];
  const dayOfMonth = today.getDate();

  return `${dayName}, ${monthName} ${dayOfMonth}`;
}


let weekKcal = localStorage.getItem("kcal-of-week") ? JSON.parse(localStorage.getItem("kcal-of-week")) : [0, 0, 0, 0, 0, 0, 0]

for (let i = 0; i < weekKcal.length; i++) {
  if ((typeof weekKcal[i]).toLowerCase() === "object") {
    weekKcal[i] = 0;
  }
}

document.getElementById("foodlog-date").innerHTML = getFormattedTodayDate();

function getCurrentTime() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${period}`;
}

// WEEK DETAILS PART

// =================================================

// LOG MEALS
let confirmLogMeal = document.getElementById("confirm-log-meal");
let clearFoodLog = document.getElementById("clear-foodlog");
let logedItemList = document.getElementById("logged-items-list");
let logMealModal = document.getElementById("log-meal-modal");

let itemsCountInHtml = document.getElementById("items-count");

let allMealsArr = localStorage.getItem("meals")
  ? JSON.parse(localStorage.getItem("meals"))
  : [];

displayMealsInFoodlog(allMealsArr);

confirmLogMeal.addEventListener("click", () => {
  Swal.fire({
    icon: "success",
    title: "Meal Logged!",
    html: `
    <p style="font-size:16px; margin-top:10px;">
      <strong>${document.getElementById("meal-name").innerHTML.trim()}</strong> (${document.getElementById("meal-servings").value} serving) has been added to your daily log.
    </p>
    <p style="color:#00a86b; font-size:18px; font-weight:bold; margin-top:12px;">
      +${document.getElementById("modal-calories").innerHTML.trim() * document.getElementById("meal-servings").value} calories
    </p>
  `,
    showConfirmButton: false,
    timer: 3000,
    customClass: {
      popup: "meal-popup",
    },
  });

  logMealModal.classList.add("hidden");

  addMeal();
});

function addMeal() {
  let mealDetails = {
    img: logMealModal.querySelector("img").getAttribute("src"),
    modalCalories: document.getElementById("modal-calories").innerHTML.trim(),
    modalProtein: document.getElementById("modal-protein").innerHTML.trim(),
    modalCarbs: document.getElementById("modal-carbs").innerHTML.trim(),
    modalFat: document.getElementById("modal-fat").innerHTML.trim(),
    mealServings: document.getElementById("meal-servings").value,
    mealName: document.getElementById("meal-name").innerHTML.trim(),
    currentTime: getCurrentTime(),
  };

  allMealsArr.push(mealDetails);
  localStorage.setItem("meals", JSON.stringify(allMealsArr));

  displayMealsInFoodlog(allMealsArr);

  itemsCountInHtml.innerHTML = `Logged Items (${allMealsArr.length})`;
}

function displayMealsInFoodlog(mealsArr) {
  if (mealsArr.length === 0) {
    logedItemList.innerHTML = null;
    noLogedFoodYed();
    clearFoodLog.setAttribute("style", "display: none");
    itemsCountInHtml.innerHTML = `Logged Items (0)`;
    weekKcal[weekKcal.length - 1] = 0
    localStorage.setItem("kcal-of-week", JSON.stringify(weekKcal));
    weekDetails.innerHTML = `<div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 6)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 6}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[0]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 5)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 5}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[1]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 4)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 4}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[2]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 3)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 3}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[3]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 2)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 2}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[4]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 1)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 1}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[5]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center bg-indigo-100 rounded-xl">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay())}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate()}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[6]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>`;

    let kcal = document.querySelectorAll(".kcal");
    kcal[kcal.length - 1].setAttribute("style", "color: #d1d5dc")

    for (let i = 0; i < kcal.length - 1; i++) {
      if (kcal[i].innerHTML.trim() == 0) {
        kcal[i].setAttribute("style", "color: #d1d5dc")
      }

      else {
        kcal[i].setAttribute("style", "color: #009966")
      }
    }
    return;
  }

  let box = "";
  let totalKcal = 0;
  let totalFat = 0;
  let totalCarbs = 0;
  let totalProtein = 0;

  for (let i = 0; i < mealsArr.length; i++) {
    box += `<div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all meal-details">
                        <div class="flex items-center gap-4">
                            <img src="${mealsArr[i].img}" alt="Chicken Handi" class="w-14 h-14 rounded-xl object-cover">
                            <div>
                                <p class="font-semibold text-gray-900">${mealsArr[i].mealName}</p>
                                <p class="text-sm text-gray-500">
                                    ${mealsArr[i].mealServings} serving
                                    <span class="mx-1">•</span>
                                    <span class="text-emerald-600">Recipe</span>
                                </p>
                                <p class="text-xs text-gray-400 mt-1">${mealsArr[i].currentTime}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="text-right">
                                <p class="text-lg font-bold text-emerald-600">${mealsArr[i].modalCalories * mealsArr[i].mealServings}</p>
                                <p class="text-xs text-gray-500">kcal</p>
                            </div>
                            <div class="hidden md:flex gap-2 text-xs text-gray-500">
                                <span class="px-2 py-1 bg-blue-50 rounded">${mealsArr[i].modalProtein} P</span>
                                <span class="px-2 py-1 bg-amber-50 rounded">${mealsArr[i].modalCarbs} C</span>
                                <span class="px-2 py-1 bg-purple-50 rounded">${mealsArr[i].modalFat} F</span>
                            </div>
                            <button class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="0">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash-can" data-prefix="fas" data-icon="trash-can" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"></path></svg></i>
                            </button>
                        </div>
                    </div>`;

    totalKcal += ((+mealsArr[i].modalCalories) * mealsArr[i].mealServings);
    totalFat += +mealsArr[i].modalFat.slice(0, mealsArr[i].modalFat.length - 1);
    totalCarbs += +mealsArr[i].modalCarbs.slice(
      0,
      mealsArr[i].modalCarbs.length - 1,
    );
    totalProtein += +mealsArr[i].modalProtein.slice(
      0,
      mealsArr[i].modalProtein.length - 1,
    );
  }

  logedItemList.innerHTML = box;
  clearFoodLog.removeAttribute("style");
  itemsCountInHtml.innerHTML = `Logged Items (${mealsArr.length})`;

  let removeFoodlogItem = document.querySelectorAll(".remove-foodlog-item");

  for (let i = 0; i < removeFoodlogItem.length; i++) {
    removeFoodlogItem[i].addEventListener("click", () => {
      removeMeal(i);
    });
  }

  document.getElementById("total-kcal-day").innerHTML =
    `${totalKcal} / 2000 kcal`;
  document
    .getElementById("calories-bar-usage")
    .setAttribute(
      "style",
      `width: ${Math.min((totalKcal / 2000) * 100, 100)}%`,
    );

  document.getElementById("total-protein-day").innerHTML =
    `${totalProtein} / 50 g`;
  document
    .getElementById("protein-bar-usage")
    .setAttribute(
      "style",
      `width: ${Math.min((totalProtein / 50) * 100, 100)}%`,
    );

  document.getElementById("total-carbs-day").innerHTML =
    `${totalCarbs} / 250 g`;
  document
    .getElementById("carbs-bar-usage")
    .setAttribute(
      "style",
      `width: ${Math.min((totalCarbs / 250) * 100, 100)}%`,
    );

  document.getElementById("total-fat-day").innerHTML = `${totalFat} / 65 g`;
  document
    .getElementById("fat-bar-usage")
    .setAttribute("style", `width: ${Math.min((totalFat / 65) * 100, 100)}%`);

  
  weekKcal[weekKcal.length - 1] = totalKcal;
  localStorage.setItem("kcal-of-week", JSON.stringify(weekKcal));
  
  weekDetails.innerHTML = `<div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 6)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 6}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[0]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 5)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 5}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[1]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 4)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 4}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[2]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 3)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 3}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[3]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 2)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 2}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[4]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 1)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 1}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[5]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center bg-indigo-100 rounded-xl">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay())}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate()}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[6]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>`;

  let kcal = document.querySelectorAll(".kcal");
  kcal[kcal.length - 1].setAttribute("style", "color: #009966")

  for (let i = 0; i < kcal.length - 1; i++) {
      if (kcal[i].innerHTML.trim() == 0) {
        kcal[i].setAttribute("style", "color: #d1d5dc")
      }

      else {
        kcal[i].setAttribute("style", "color: #009966")
      }
    }
}

function removeMeal(index) {
  allMealsArr.splice(index, 1);
  localStorage.setItem("meals", JSON.stringify(allMealsArr));

  displayMealsInFoodlog(allMealsArr);

  document.getElementById("item-removed-from-log").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("item-removed-from-log").classList.add("hidden");
  }, 3000);
}

function noLogedFoodYed() {
  if (!logedItemList.querySelectorAll("meal-details").length) {
    logedItemList.innerHTML = `<div class="text-center py-8 text-gray-500 empty-slate">
                  <i class="mb-3 text-4xl text-gray-300" data-fa-i2svg=""><svg class="svg-inline--fa fa-utensils" data-prefix="fas" data-icon="utensils" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"></path></svg></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm mb-4">
                    Add meals from the Meals page or scan products
                  </p>
                  <div class="flex justify-center gap-3">
                    <a href="#" class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all" id="browse-recipes">
                      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg="">
                          <path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                      Browse Recipes
                    </a>
                    <a href="#" class="nav-link inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all" id="scan-product">
                      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-barcode" data-prefix="fas" data-icon="barcode" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg="">
                          <path fill="currentColor" d="M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32s32-14.3 32-32L64 64c0-17.7-14.3-32-32-32zm88 0c-13.3 0-24 10.7-24 24l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24zm72 32l0 384c0 17.7 14.3 32 32 32s32-14.3 32-32l0-384c0-17.7-14.3-32-32-32s-32 14.3-32 32zm208-8l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24zm-96 0l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                      Scan Product
                    </a>
                  </div>
                </div>`;

    let browseRecipes = document.getElementById("browse-recipes");
    let scanProduct = document.getElementById("scan-product");

    browseRecipes.addEventListener("click", () => {
      runApp();

      navLinks[0].setAttribute(
        "class",
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all bg-emerald-50 text-emerald-700",
      );

      for (let i = 1; i < navLinks.length; i++) {
        navLinks[i].setAttribute(
          "class",
          "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-gray-600 hover:bg-gray-50",
        );
      }

      header.querySelector("h1").innerHTML = "Meals & Recipes";
      header.querySelector("p").innerHTML =
        "Discover delicious and nutritious recipes tailored for you";

      searchFiltersSection.classList.remove("hidden");
      mealCategoriesSection.classList.remove("hidden");
      allRecipesSection.classList.remove("hidden");
      mealDetails.classList.add("hidden");

      foodlogSection.classList.add("hidden");
    });

    scanProduct.addEventListener("click", () => {
      runApp();

      navLinks[1].setAttribute(
        "class",
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all bg-emerald-50 text-emerald-700",
      );

      for (let i = 0; i < navLinks.length; i++) {
        if (i === 1) continue;

        navLinks[i].setAttribute(
          "class",
          "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-gray-600 hover:bg-gray-50",
        );
      }

      header.querySelector("h1").innerHTML = "Product Scanner";
      header.querySelector("p").innerHTML =
        "Search packaged foods by name or barcode";

      productSection.classList.remove("hidden");
      foodlogSection.classList.add("hidden");
    });

    document.getElementById("total-kcal-day").innerHTML = `0 / 2000 kcal`;
    document
      .getElementById("calories-bar-usage")
      .setAttribute("style", `width: 0%`);

    document.getElementById("total-protein-day").innerHTML = `0 / 50 g`;
    document
      .getElementById("protein-bar-usage")
      .setAttribute("style", `width: 0%`);

    document.getElementById("total-carbs-day").innerHTML = `0 / 250 g`;
    document
      .getElementById("carbs-bar-usage")
      .setAttribute("style", `width: 0%`);

    document.getElementById("total-fat-day").innerHTML = `0 / 65 g`;
    document.getElementById("fat-bar-usage").setAttribute("style", `width: 0%`);
  }
}

// Clear all btn
clearFoodLog.addEventListener("click", () => {
  Swal.fire({
    icon: "warning",
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    showCancelButton: true,
    confirmButtonText: "Yes, clear it!",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#f44336",
    cancelButtonColor: "#6b7280",
    reverseButtons: true,
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        icon: "success",
        title: "Cleared!",
        text: "Your food log has been cleared.",
        showConfirmButton: false,
        timer: 1800,
        customClass: {
          popup: "cleared-popup",
        },
      });

      noLogedFoodYed();
      allMealsArr = [];
      localStorage.setItem("meals", JSON.stringify(allMealsArr));
      itemsCountInHtml.innerHTML = `Logged Items (${allMealsArr.length})`;
      clearFoodLog.setAttribute("style", "display: none");
      document
        .getElementById("item-removed-from-log")
        .classList.remove("hidden");

        weekKcal[weekKcal.length - 1] = 0
    localStorage.setItem("kcal-of-week", JSON.stringify(weekKcal));
    weekDetails.innerHTML = `<div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 6)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 6}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[0]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 5)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 5}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[1]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 4)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 4}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[2]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 3)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 3}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[3]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 2)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 2}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[4]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 1)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 1}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[5]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center bg-indigo-100 rounded-xl">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay())}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate()}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${weekKcal[6]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>`;

      setTimeout(() => {
        document
          .getElementById("item-removed-from-log")
          .classList.add("hidden");
      }, 3000);
    }
  });
});
// LOG MEALS

// LOG PRODUCT
function addProduct() {
  let productDetails = {
    img: document.getElementById("product-detail-modal").querySelector("img").getAttribute("src"),
    modalCalories: document.getElementById("product-calories").innerHTML.trim(),
    modalProtein: document.getElementById("product-calories").innerHTML.trim(),
    modalCarbs: document.getElementById("product-carbs").innerHTML.trim(),
    modalFat: document.getElementById("product-fat").innerHTML.trim(),
    mealName: document.getElementById("product-name").innerHTML.trim(),
    mealServings: 1,
    currentTime: getCurrentTime(),
  };

  allMealsArr.push(productDetails);
  localStorage.setItem("meals", JSON.stringify(allMealsArr));

  displayMealsInFoodlog(allMealsArr);

  itemsCountInHtml.innerHTML = `Logged Items (${allMealsArr.length})`;
}
// LOG PRODUCT

function dayEndLoop() {
  const now = new Date();
  const msToMidnight =
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;

  let kcalArr = shiftKcalOfWeek();

    weekDetails.innerHTML = `<div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 6)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 6}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[0]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 5)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 5}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[1]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 4)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 4}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[2]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 3)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 3}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[3]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 2)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 2}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[4]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay() - 1)}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate() - 1}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[5]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>

              <div class="text-center bg-indigo-100 rounded-xl">
                <p class="text-xs text-gray-500 mb-1">${getDayOfThisWeek(date.getDay())}</p>
                <p class="text-sm font-medium text-gray-900">${date.getDate()}</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold kcal">${kcalArr[6]}</p>
                  <p class="text-xs">kcal</p>
                </div>
              </div>`;

  setTimeout(() => {
    dayEndLoop();
  }, msToMidnight);
}

function shiftKcalOfWeek() {
  let kcalArr = JSON.parse(localStorage.getItem("kcal-of-week"));

  for (let i = 0; i < kcalArr.length - 1; i++) {
    kcalArr[i] = kcal[i + 1]
  }

  kcal[kcal.length - 1] = 0

  localStorage.setItem("kcal-of-week", JSON.stringify(kcalArr));

  return kcalArr
}

dayEndLoop();


