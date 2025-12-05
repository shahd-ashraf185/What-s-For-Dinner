let recipes = [
  {
    title: "French Onion Soup",
    img: "images/3.avif",
    rating: 4.7,
    reviews: 267,
    prepTime: "15 min",
    cookTime: "60 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    description:
      "A rich, savory soup made by slowly caramelizing onions and simmering them in beef broth, topped with toasted baguette and melted cheese.",
    ingredients: [
      "4 large onions, thinly sliced",
      "1/2 cup white wine",
      "1 liter beef broth",
      "4 tablespoons butter",
      "2 bay leaves",
      "1 sprig thyme",
      "Baguette slices and Gruyère cheese for topping",
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes.",
    ],
    tips: [
      "Caramelize the onions slowly over medium-low heat, be patient — this develops deep sweet flavor (avoid high heat to prevent burning).",
      "Deglaze with wine (or a splash of water) to lift fond from the pot for extra flavor.",
      "Use day-old baguette for best texture when toasting and broiling.",
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
    alert: {
      title: "Extended Preparation Time",
      dec: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    },
  },

  {
    title: "Chicken Alfredo Pasta",
    img: "images/6.avif",
    rating: 4.8,
    reviews: 421,
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    description:
      "Creamy fettuccine tossed with a buttery Parmesan sauce and slices of golden chicken — quick comfort pasta.",
    ingredients: [
      "250g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 tablespoons butter",
      "Salt and black pepper",
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden and cooked through.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken, use reserved pasta water if needed to loosen sauce.",
      "Serve hot with parsley.",
    ],
    tips: [
      "Salt the pasta water well before cooking so the pasta absorbs seasoning as it cooks (don’t oversalt — taste the water).",
      "Reserve a cup of pasta water before draining; adding a little of the starchy water helps emulsify and thicken the sauce.",
      "Grate fresh parmesan for best melt and flavor (pre-grated can be grainy).",
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg",
    },
  },

  {
    title: "Beef Tacos",
    img: "images/5.avif",
    rating: 4.2,
    reviews: 310,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    description:
      "Seasoned ground beef tucked into warm tortillas and finished with fresh lettuce and cheddar.",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning (or homemade blend)",
      "8 small tortillas",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese",
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately.",
    ],
    tips: [
      "Brown the beef well to develop flavor; drain excess fat if needed for a cleaner taco.",
      "Warm tortillas over an open flame or in a dry skillet for pliability and better texture.",
      "Add a squeeze of lime and fresh cilantro for brightness.",
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg",
    },
  },

  {
    title: "Vegetable Stir Fry",
    img: "images/4.avif",
    rating: 4.6,
    reviews: 189,
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    description:
      "Quick wok-tossed mixed vegetables in a savory soy-sesame sauce — great over rice or noodles.",
    ingredients: [
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "1 clove garlic, minced",
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles.",
    ],
    tips: [
      "Have all vegetables prepped and ready before heating the wok — stir-fry is very fast.",
      "Cook on high heat and keep ingredients moving for best texture.",
      "If using vegetables that release water (e.g., mushrooms), add them later or cook separately to avoid sogginess.",
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg",
    },
    alert: {
      title: "Extended Preparation Time",
      dec: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    },
  },

  {
    title: "Creamy Spaghetti Carbonara",
    img: "images/1.avif",
    rating: 4.9,
    reviews: 502,
    prepTime: "25 min",
    cookTime: "15 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving.",
    ],
    tips: [
      "Preheat a pizza stone or baking steel well so the base crisps quickly and avoids a soggy center.",
      "Avoid overloading with watery toppings; pat wet ingredients dry or sauté briefly to concentrate flavor.",
      "Use high oven temperature and a short bake time for a crisp crust and melted cheese.",
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg",
    },
  },
];

function random() {
  let randomNumber = Math.floor(Math.random() * recipes.length);
  let re = recipes[randomNumber];
  // console.log(randomNumber);
  // console.log(recipes[randomNumber]);
  //se1
  document.getElementById("img").style.backgroundImage = `url('${re.img}')`;
  document.getElementById("rating").innerHTML = re.rating;
  document.getElementById("rev").innerHTML = re.reviews;
  document.getElementById("preTime").innerHTML = re.prepTime;
  document.getElementById("cookTime").innerHTML = re.cookTime;
  document.getElementById("servings").innerHTML = `${re.servings} people`;
  document.getElementById("level").innerHTML = re.level;
  document.getElementById("cui").innerHTML = re.cuisine;
  document.getElementById("titel").innerHTML = re.title;
  document.getElementById("dec").innerHTML = re.description;
  if (re.alert) {
    document.getElementById("alertt").innerHTML = `
        <div class="alert d-flex align-items-center bg-warning-subtle border-start border-bottom-0 border-end-0 border-top-0 rounded-4 border-5 border-danger">
              <i class="fa-solid fa-triangle-exclamation fa-beat-fade me-4 fs-1" style="color: #b71515;"></i>
              <div class="">
                <h5 class="text-danger">${re.alert.title}</h5>
              <p class="text-danger-emphasis">${re.alert.dec}</p>

              </div>
             </div>`;
  } else {
    document.getElementById("alertt").innerHTML = "";
  }

  //se2
  // document.getElementById("alertt").innerHTML=
  //!ingredients
  let ingredients = "";
  for (let i = 0; i < re.ingredients.length; i++) {
    ingredients += `
                        <li class="py-3 fw-medium text-secondary d-flex align-items-center  "><span class="fw-bold s">${
                          i + 1
                        }</span> <span  class="w-75">${
      re.ingredients[i]
    }</span></li>
            `;
  }
  document.getElementById("Ingredients").innerHTML = ingredients;
  //!Instructions
  let Instructions = "";
  for (let x = 0; x < re.instruction.length; x++) {
    Instructions += `
                <li class="py-3 fw-medium text-secondary d-flex align-items-center  "><span class="fw-bold s">${
                  x + 1
                }</span> <span  class="w-75">${re.instruction[x]}</span></li>
            `;
  }
  document.getElementById("instructions").innerHTML = Instructions;
  //!Nutrition
  document.getElementById("Calories").innerHTML = re.nutrition.calories;
  document.getElementById("Protein").innerHTML = re.nutrition.protein;
  document.getElementById("Carbohydrates").innerHTML = re.nutrition.carbs;
  document.getElementById("Fat").innerHTML = re.nutrition.fat;
  document.getElementById("Fiber").innerHTML = re.nutrition.fiber;
  document.getElementById("Sodium").innerHTML = re.nutrition.sodium;

  //!Chef's Tips

  let tips = "";
  for (let y = 0; y < re.tips.length; y++) {
    tips += `
                  <li class="w-100 border-start border-3 border-warning rounded-2 px-3 py-3 mb-3"> <i class="fa-solid fa-circle-check fa-beat-fade me-2 fs-4" style="color: #e17100;"></i><span>${re.tips[y]}</span></li>

            `;
  }
  document.getElementById("tips").innerHTML = tips;
}
