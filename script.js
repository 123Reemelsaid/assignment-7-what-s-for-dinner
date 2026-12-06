var foodImg = document.getElementById("food-img");
var rating = document.getElementById("rating");
var reviews = document.getElementById("reviews");
var prep = document.getElementById("prep");
var cook = document.getElementById("cook");
var servings = document.getElementById("servings");
var level = document.getElementById("badge1");
var type = document.getElementById("badge2");
var title = document.getElementById("title");
var desc = document.getElementById("desc");
var ingredients = document.getElementById("ingredients");
var instructions = document.getElementById("instructions");
var nutrition = document.getElementById("nutrition");
var tipText = document.getElementById("tip-text");
var moreBtn = document.getElementById("btn-more");
var recipes;

function showRecipe(){

 recipes = [
  {
    title: "Thai Green Curry",
    desc: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "images/thai-curry.jpg",
    rating: "4.7",
    reviews: "312",
    prep: "15 min",
    cook: "25 min",
    servings: "4 people",
    level: "Intermediate",
    type: "Asian",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    steps: [
      "Fry the curry paste in a little coconut cream for 2 minutes.",
      "Add the chicken and cook until it changes color.",
      "Pour in the coconut milk and bring to a simmer.",
      "Add the vegetables and cook for 10 minutes.",
      "Season with fish sauce and palm sugar.",
      "Stir in the basil and serve with rice."
    ],
    nutrition: [
      ["Calories", "480 kcal"],
      ["Protein", "32g"],
      ["Carbohydrates", "18g"],
      ["Fat", "31g"]
    ],
    tip: "Add the basil at the very end so it keeps its color and smell."
  },

  {
    title: "Creamy Spaghetti Carbonara",
    desc: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/c987e47793-062e728ad4ccc343589c.png",
    rating: "4.8",
    reviews: "234",
    prep: "15 min",
    cook: "20 min",
    servings: "4 people",
    level: "Easy",
    type: "Italian",
    ingredients: [
      "400g spaghetti pasta",
      "150g pancetta, diced",
      "4 egg yolks + 1 whole egg",
      "100g pecorino cheese, grated",
      "Black pepper"
    ],
    steps: [
      "Boil the spaghetti in salted water.",
      "Fry the pancetta until crispy.",
      "Mix the eggs and cheese in a bowl.",
      "Toss the hot pasta with the pancetta, then add the egg mix off the heat.",
      "Add a little pasta water and serve right away."
    ],
    nutrition: [
      ["Calories", "520 kcal"],
      ["Protein", "28g"],
      ["Carbohydrates", "62g"],
      ["Fat", "18g"]
    ],
    tip: "Use room temperature eggs for a smoother sauce consistency"
  },

  {
    title: "Egyptian Koshari",
    desc: "Rice, lentils and pasta topped with spicy tomato sauce and crispy onions",
    image: "images/koshari.jpg",
    rating: "4.9",
    reviews: "528",
    prep: "20 min",
    cook: "40 min",
    servings: "6 people",
    level: "Intermediate",
    type: "Egyptian",
    ingredients: [
      "1 cup rice",
      "1 cup brown lentils",
      "1 cup small pasta",
      "1 cup chickpeas",
      "3 onions, thinly sliced",
      "400g tomato sauce",
      "2 tablespoons vinegar",
      "Garlic, cumin and chili"
    ],
    steps: [
      "Cook the lentils until soft, then drain.",
      "Cook the rice and the pasta separately.",
      "Fry the onions until golden and crispy.",
      "Simmer the tomato sauce with garlic, cumin and chili.",
      "Layer rice, lentils, pasta and chickpeas in a bowl.",
      "Top with sauce and crispy onions."
    ],
    nutrition: [
      ["Calories", "610 kcal"],
      ["Protein", "20g"],
      ["Carbohydrates", "105g"],
      ["Fat", "12g"]
    ],
    tip: "Fry the onions in batches so they get crispy and not soggy."
  },

  {
    title: "Grilled Chicken Salad",
    desc: "Light and fresh salad with juicy grilled chicken and lemon dressing",
    image: "images/salad.jpg",
    rating: "4.5",
    reviews: "176",
    prep: "10 min",
    cook: "15 min",
    servings: "2 people",
    level: "Easy",
    type: "Healthy",
    ingredients: [
      "2 chicken breasts",
      "Mixed lettuce leaves",
      "1 cucumber, sliced",
      "2 tomatoes, chopped",
      "3 tablespoons olive oil",
      "1 lemon, juiced"
    ],
    steps: [
      "Season the chicken and grill it for 6 minutes on each side.",
      "Let the chicken rest, then slice it.",
      "Mix the vegetables in a big bowl.",
      "Whisk the olive oil and lemon juice.",
      "Add the chicken on top and pour the dressing."
    ],
    nutrition: [
      ["Calories", "340 kcal"],
      ["Protein", "38g"],
      ["Carbohydrates", "9g"],
      ["Fat", "16g"]
    ],
    tip: "Let the chicken rest for 5 minutes so it stays juicy."
  }
];


}


var n = 0;
var r;

function displayRecipe() {

  r = recipes[n];

  foodImg.src = r.image;
  rating.innerText = r.rating;
  reviews.innerText = "(" + r.reviews + " reviews)";
  prep.innerText = r.prep;
  cook.innerText = r.cook;
  servings.innerText = r.servings;
  level.innerText = r.level;
  type.innerText = r.type;
  title.innerText = r.title;
  desc.innerText = r.desc;
  tipText.innerText = r.tip;

  var box = "";
  for (var i = 0; i < r.ingredients.length; i++) {
    box += `
      <div class="item"><span class="num">${i + 1}</span>${r.ingredients[i]}</div>
    `
  }
  ingredients.innerHTML = box;

  box = "";
  for (var i = 0; i < r.steps.length; i++) {
    box += `
      <div class="item"><span class="num">${i + 1}</span>${r.steps[i]}</div>
    `
  }
  instructions.innerHTML = box;

  box = "";
  for (var i = 0; i < r.nutrition.length; i++) {
    box += `
      <div class="col-6"><div class="nutri"><small>${r.nutrition[i][0]}</small><b>${r.nutrition[i][1]}</b></div></div>
    `
  }
  nutrition.innerHTML = `<div class="row g-3">${box}</div>`;

}

showRecipe();
displayRecipe();

moreBtn.onclick = function () {
  n++;
  if (n == recipes.length) {
    n = 0;
  }
  displayRecipe();
};