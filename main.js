const input = document.getElementById("input");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");

async function fetchMeals(query){

  if(!query){
    results.textContent = "Please enter food name";
    return;
  }

  try{
    const url =
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

    const response = await fetch(url);
    const data = await response.json();

    results.innerHTML = "";

    if(!data.meals){
      results.textContent = "No recipes found";
      return;
    }

    data.meals.forEach(meal => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" width="150">
        <br><br>
        <button>Favorite</button>
      `;

      card.querySelector("button").onclick =
        () => saveFavorite(meal.strMeal);

      results.appendChild(card);
    });

  } catch {
    results.textContent =
      "API Error — Check internet connection";
  }
}

function saveFavorite(name){
  let fav =
    JSON.parse(localStorage.getItem("fav")) || [];

  fav.push(name);
  localStorage.setItem("fav", JSON.stringify(fav));
  alert("Saved!");
}

searchBtn.addEventListener("click", () => {
  fetchMeals(input.value.trim());
});
