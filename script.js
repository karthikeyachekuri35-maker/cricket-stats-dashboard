// ==========================================
// SMART FRIDGE
// ==========================================


// ---------- STARTING FOOD ----------

const foods = [
  {
    name: "Milk",
    quantity: "1 packet",
    expiry: "2026-08-17"
  },
  {
    name: "Tomatoes",
    quantity: "5 pieces",
    expiry: "2026-08-17"
  },
  {
    name: "Spinach",
    quantity: "1 bunch",
    expiry: "2026-08-18"
  },
  {
    name: "Cheese",
    quantity: "1 pack",
    expiry: "2026-08-21"
  }
];


// ---------- TRACKING ----------

let usedCount = 0;
let moneySaved = 620;


// ---------- HTML ELEMENTS ----------

const foodList = document.getElementById("foodList");

const totalItems = document.getElementById("totalItems");

const urgentItems = document.getElementById("urgentItems");

const moneySavedElement =
  document.getElementById("moneySaved");

const modal =
  document.getElementById("foodModal");

const addFoodBtn =
  document.getElementById("addFoodBtn");

const closeModal =
  document.getElementById("closeModal");

const saveFood =
  document.getElementById("saveFood");

const refreshBtn =
  document.getElementById("refreshBtn");

const fridgeBtn =
  document.getElementById("fridgeBtn");

const shoppingBtn =
  document.getElementById("shoppingBtn");

const wasteBtn =
  document.getElementById("wasteBtn");

const shoppingSection =
  document.getElementById("shoppingSection");

const wasteSection =
  document.getElementById("wasteSection");

const shoppingList =
  document.getElementById("shoppingList");

const wasteReport =
  document.getElementById("wasteReport");

const foodName =
  document.getElementById("foodName");

const foodQuantity =
  document.getElementById("foodQuantity");

const foodExpiry =
  document.getElementById("foodExpiry");


// ==========================================
// EXPIRY CALCULATOR
// ==========================================

function getDaysLeft(expiryDate) {

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const expiry = new Date(expiryDate);

  expiry.setHours(0, 0, 0, 0);

  return Math.ceil(
    (expiry - today) /
    (1000 * 60 * 60 * 24)
  );
}


// ==========================================
// PRIORITY
// ==========================================

function getPriority(daysLeft) {

  if (daysLeft <= 2) {
    return "HIGH";
  }

  if (daysLeft <= 5) {
    return "MEDIUM";
  }

  return "LOW";
}


// ==========================================
// EXPIRY TEXT
// ==========================================

function getExpiryText(daysLeft) {

  if (daysLeft < 0) {
    return "Expired!";
  }

  if (daysLeft === 0) {
    return "Expires today";
  }

  if (daysLeft === 1) {
    return "Expires tomorrow";
  }

  return "Expires in " + daysLeft + " days";
}


// ==========================================
// DISPLAY FOOD
// ==========================================

function displayFoods() {

  foodList.innerHTML = "";


  // Sort by expiry

  foods.sort(function(a, b) {

    return getDaysLeft(a.expiry) -
           getDaysLeft(b.expiry);

  });


  if (foods.length === 0) {

    foodList.innerHTML = `
      <div class="food-item">
        <strong>🧊 Fridge is empty</strong>
        <small>Add some food!</small>
      </div>
    `;

  }


  foods.forEach(function(food, index) {

    const daysLeft =
      getDaysLeft(food.expiry);

    const priority =
      getPriority(daysLeft);

    const expiryText =
      getExpiryText(daysLeft);


    const item =
      document.createElement("div");

    item.className = "food-item";


    item.innerHTML = `

      <div>

        <strong>
          ${food.name}
        </strong>

        <br>

        <small>
          ${food.quantity} • ${expiryText}
        </small>

      </div>

      <div>

        <span class="priority">
          ${priority}
        </span>

        <br>

        <button
          onclick="useFood(${index})"
        >
          USE NOW
        </button>

      </div>

    `;


    foodList.appendChild(item);

  });


  // Update dashboard

  totalItems.textContent =
    foods.length;


  urgentItems.textContent =
    foods.filter(function(food) {

      return getDaysLeft(food.expiry) <= 2;

    }).length;


  moneySavedElement.textContent =
    "₹" + moneySaved;

}


// ==========================================
// USE FOOD
// ==========================================

function useFood(index) {

  const food =
    foods[index];


  if (!food) {
    return;
  }


  alert(
    "🍽️ " +
    food.name +
    " has been marked as used!"
  );


  foods.splice(index, 1);


  usedCount++;

  moneySaved += 50;


  displayFoods();

}


// ==========================================
// ADD FOOD BUTTON
// ==========================================

addFoodBtn.addEventListener(
  "click",
  function() {

    modal.style.display = "flex";

  }
);


// ==========================================
// CLOSE MODAL
// ==========================================

closeModal.addEventListener(
  "click",
  function() {

    modal.style.display = "none";

  }
);


// ==========================================
// ADD FOOD
// ==========================================

saveFood.addEventListener(
  "click",
  function() {

    const name =
      foodName.value.trim();

    const quantity =
      foodQuantity.value.trim();

    const expiry =
      foodExpiry.value;


    if (
      !name ||
      !quantity ||
      !expiry
    ) {

      alert(
        "⚠️ Please fill in all the details."
      );

      return;

    }


    foods.push({

      name: name,

      quantity: quantity,

      expiry: expiry

    });


    foodName.value = "";

    foodQuantity.value = "";

    foodExpiry.value = "";


    modal.style.display = "none";


    displayFoods();

  }
);


// ==========================================
// REFRESH BUTTON
// ==========================================

refreshBtn.addEventListener(
  "click",
  function() {

    displayFoods();

    alert("🔄 Fridge refreshed!");

  }
);


// ==========================================
// MY FRIDGE BUTTON
// ==========================================

fridgeBtn.addEventListener(
  "click",
  function() {

    shoppingSection.style.display = "none";

    wasteSection.style.display = "none";

    document
      .querySelector(".use-first")
      .scrollIntoView({
        behavior: "smooth"
      });

  }
);


// ==========================================
// SHOPPING LIST
// ==========================================

shoppingBtn.addEventListener(
  "click",
  function() {

    wasteSection.style.display = "none";

    shoppingSection.style.display = "block";


    if (foods.length === 0) {

      shoppingList.innerHTML = `
        <p>🎉 Your fridge is empty!</p>
        <p>Time to plan your next grocery trip.</p>
      `;

      return;

    }


    shoppingList.innerHTML = `

      <div class="food-item">

        <div>

          <strong>🛒 Shopping suggestions</strong>

          <br>

          <small>
            Check these items before buying:
          </small>

        </div>

      </div>

      ${foods.map(function(food) {

        return `
          <div class="food-item">

            <div>

              <strong>
                ${food.name}
              </strong>

              <br>

              <small>
                Already in fridge:
                ${food.quantity}
              </small>

            </div>

            <span>
              ✅ HAVE
            </span>

          </div>
        `;

      }).join("")}

    `;


    shoppingSection.scrollIntoView({
      behavior: "smooth"
    });

  }
);


// ==========================================
// WASTE REPORT
// ==========================================

wasteBtn.addEventListener(
  "click",
  function() {

    shoppingSection.style.display = "none";

    wasteSection.style.display = "block";


    wasteReport.innerHTML = `

      <div class="food-item">

        <div>

          <strong>🍽️ Food Used</strong>

          <br>

          <small>
            Items successfully used
          </small>

        </div>

        <strong>
          ${usedCount}
        </strong>

      </div>


      <div class="food-item">

        <div>

          <strong>💰 Money Saved</strong>

          <br>

          <small>
            Estimated savings
          </small>

        </div>

        <strong>
          ₹${moneySaved}
        </strong>

      </div>


      <div class="food-item">

        <div>

          <strong>🌱 Waste Prevention</strong>

          <br>

          <small>
            Every food item used helps
            reduce household waste.
          </small>

        </div>

        <strong>
          ${usedCount > 0 ? "GOOD!" : "START"}
        </strong>

      </div>

    `;


    wasteSection.scrollIntoView({
      behavior: "smooth"
    });

  }
);


// ==========================================
// CLOSE MODAL BY CLICKING OUTSIDE
// ==========================================

modal.addEventListener(
  "click",
  function(event) {

    if (event.target === modal) {

      modal.style.display = "none";

    }

  }
);


// ==========================================
// START APP
// ==========================================

displayFoods();