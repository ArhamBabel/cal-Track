const FOOD_DB = [
  { name: "Apple", category: "Fruits", serving: "1 medium", calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { name: "Banana", category: "Fruits", serving: "1 medium", calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { name: "Orange", category: "Fruits", serving: "1 medium", calories: 62, protein: 1.2, carbs: 15, fat: 0.2 },
  { name: "Grapes", category: "Fruits", serving: "1 cup", calories: 104, protein: 1.1, carbs: 27, fat: 0.2 },
  { name: "Strawberries", category: "Fruits", serving: "1 cup", calories: 49, protein: 1, carbs: 12, fat: 0.5 },
  { name: "Mango", category: "Fruits", serving: "1 cup sliced", calories: 99, protein: 1.4, carbs: 25, fat: 0.6 },
  { name: "Watermelon", category: "Fruits", serving: "1 cup diced", calories: 46, protein: 0.9, carbs: 12, fat: 0.2 },
  { name: "Pineapple", category: "Fruits", serving: "1 cup chunks", calories: 82, protein: 0.9, carbs: 22, fat: 0.2 },
  { name: "Broccoli", category: "Vegetables", serving: "1 cup chopped", calories: 55, protein: 3.7, carbs: 11, fat: 0.6 },
  { name: "Spinach", category: "Vegetables", serving: "2 cups raw", calories: 14, protein: 1.7, carbs: 2.2, fat: 0.2 },
  { name: "Carrot", category: "Vegetables", serving: "1 cup chopped", calories: 52, protein: 1.2, carbs: 12, fat: 0.3 },
  { name: "Tomato", category: "Vegetables", serving: "1 medium", calories: 22, protein: 1.1, carbs: 4.8, fat: 0.2 },
  { name: "Cucumber", category: "Vegetables", serving: "1 cup sliced", calories: 16, protein: 0.7, carbs: 3.8, fat: 0.1 },
  { name: "Bell Pepper", category: "Vegetables", serving: "1 medium", calories: 31, protein: 1, carbs: 7, fat: 0.3 },
  { name: "Onion", category: "Vegetables", serving: "1 medium", calories: 44, protein: 1.2, carbs: 10, fat: 0.1 },
  { name: "Chicken Breast", category: "Proteins", serving: "100 g cooked", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Salmon", category: "Proteins", serving: "100 g cooked", calories: 208, protein: 20, carbs: 0, fat: 13 },
  { name: "Eggs", category: "Proteins", serving: "1 large", calories: 72, protein: 6.3, carbs: 0.4, fat: 4.8 },
  { name: "Tofu", category: "Proteins", serving: "100 g", calories: 76, protein: 8, carbs: 1.9, fat: 4.8 },
  { name: "Greek Yogurt", category: "Proteins", serving: "170 g", calories: 100, protein: 17, carbs: 6, fat: 0.7 },
  { name: "Paneer", category: "Proteins", serving: "100 g", calories: 265, protein: 18, carbs: 1.2, fat: 20.8 },
  { name: "Lentils/Dal", category: "Proteins", serving: "1 cup cooked", calories: 230, protein: 18, carbs: 40, fat: 0.8 },
  { name: "Tuna", category: "Proteins", serving: "100 g canned", calories: 132, protein: 29, carbs: 0, fat: 1 },
  { name: "White Rice", category: "Grains", serving: "1 cup cooked", calories: 205, protein: 4.3, carbs: 45, fat: 0.4 },
  { name: "Brown Rice", category: "Grains", serving: "1 cup cooked", calories: 216, protein: 5, carbs: 45, fat: 1.8 },
  { name: "Whole Wheat Bread", category: "Grains", serving: "1 slice", calories: 80, protein: 4, carbs: 14, fat: 1 },
  { name: "Oats", category: "Grains", serving: "1 cup cooked", calories: 154, protein: 6, carbs: 27, fat: 3 },
  { name: "Quinoa", category: "Grains", serving: "1 cup cooked", calories: 222, protein: 8, carbs: 39, fat: 3.6 },
  { name: "Pasta", category: "Grains", serving: "1 cup cooked", calories: 221, protein: 8, carbs: 43, fat: 1.3 },
  { name: "Roti/Chapati", category: "Grains", serving: "1 medium", calories: 120, protein: 3.5, carbs: 22, fat: 3 },
  { name: "Whole Milk", category: "Dairy", serving: "1 cup", calories: 149, protein: 7.7, carbs: 11.7, fat: 8 },
  { name: "Cheese", category: "Dairy", serving: "1 slice", calories: 113, protein: 7, carbs: 0.4, fat: 9 },
  { name: "Butter", category: "Dairy", serving: "1 tbsp", calories: 102, protein: 0.1, carbs: 0, fat: 11.5 },
  { name: "Whey Protein Shake", category: "Dairy", serving: "1 scoop with water", calories: 120, protein: 24, carbs: 3, fat: 1.5 },
  { name: "Almonds", category: "Snacks", serving: "1 oz", calories: 164, protein: 6, carbs: 6, fat: 14 },
  { name: "Peanut Butter", category: "Snacks", serving: "1 tbsp", calories: 94, protein: 4, carbs: 3.5, fat: 8 },
  { name: "Dark Chocolate", category: "Snacks", serving: "1 oz", calories: 170, protein: 2, carbs: 13, fat: 12 },
  { name: "Protein Bar", category: "Snacks", serving: "1 bar", calories: 200, protein: 20, carbs: 22, fat: 7 },
  { name: "Popcorn", category: "Snacks", serving: "3 cups air-popped", calories: 93, protein: 3, carbs: 19, fat: 1 },
  { name: "Black Coffee", category: "Beverages", serving: "1 cup", calories: 2, protein: 0.3, carbs: 0, fat: 0 },
  { name: "Green Tea", category: "Beverages", serving: "1 cup", calories: 2, protein: 0, carbs: 0, fat: 0 },
  { name: "Orange Juice", category: "Beverages", serving: "1 cup", calories: 112, protein: 1.7, carbs: 26, fat: 0.5 },
  { name: "Coconut Water", category: "Beverages", serving: "1 cup", calories: 46, protein: 1.7, carbs: 9, fat: 0.5 },
  { name: "Soft Drink", category: "Beverages", serving: "1 can", calories: 140, protein: 0, carbs: 39, fat: 0 },
  { name: "Chicken Biryani", category: "Common Meals", serving: "1 plate", calories: 550, protein: 24, carbs: 68, fat: 20 },
  { name: "Sandwich", category: "Common Meals", serving: "1 sandwich", calories: 320, protein: 16, carbs: 38, fat: 12 },
  { name: "Caesar Salad", category: "Common Meals", serving: "1 bowl", calories: 330, protein: 12, carbs: 12, fat: 26 },
  { name: "Burger", category: "Common Meals", serving: "1 burger", calories: 540, protein: 25, carbs: 42, fat: 30 },
  { name: "Pizza Slice", category: "Common Meals", serving: "1 slice", calories: 285, protein: 12, carbs: 36, fat: 10 },
  { name: "Dosa", category: "Common Meals", serving: "1 dosa", calories: 168, protein: 4, carbs: 29, fat: 4 },
  { name: "Idli", category: "Common Meals", serving: "2 pcs", calories: 116, protein: 4, carbs: 24, fat: 0.8 }
];

const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack"];
const QUICK = ["Apple", "Banana", "White Rice", "Chicken Breast", "Eggs", "Whole Wheat Bread"];
const DEFAULT_SETTINGS = { calorieGoal: 2000, proteinTarget: 150, carbsTarget: 250, fatTarget: 67, darkMode: false };
const state = {
  view: "dashboard",
  query: "",
  addMode: "search",
  customDraft: { name: "", serving: "", calories: "", protein: "", carbs: "", fat: "" },
  selectedFood: null,
  selectedMeal: "Breakfast",
  servings: 1,
  collapsedMeals: {},
  toast: null,
  toastTimer: null,
  lastDeleted: null,
  customFoods: JSON.parse(localStorage.getItem("caltrack-custom-foods") || "[]"),
  waterLog: JSON.parse(localStorage.getItem("caltrack-water-log") || "{}"),
  log: JSON.parse(localStorage.getItem("caltrack-log") || "[]"),
  settings: { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem("caltrack-settings") || "{}") }
};
const numberAnimation = {
  previousCalories: null,
  displayCalories: null,
  targetCalories: null,
  frame: null
};

const app = document.querySelector("#app");

function save() {
  localStorage.setItem("caltrack-log", JSON.stringify(state.log));
  localStorage.setItem("caltrack-settings", JSON.stringify(state.settings));
  localStorage.setItem("caltrack-custom-foods", JSON.stringify(state.customFoods));
  localStorage.setItem("caltrack-water-log", JSON.stringify(state.waterLog));
  localStorage.setItem("caltrack-last-opened", todayKey());
}

function todayKey() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayEntries() {
  return state.log.filter((entry) => entry.date === todayKey());
}

function todayWater() {
  return Number(state.waterLog[todayKey()] || 0);
}

function addWaterGlass() {
  const key = todayKey();
  state.waterLog[key] = todayWater() + 1;
  save();
  render();
}

function initializeToday() {
  const key = todayKey();
  if (localStorage.getItem("caltrack-last-opened") !== key) {
    localStorage.setItem("caltrack-last-opened", key);
  }
  if (!state.waterLog[key]) {
    state.waterLog[key] = 0;
  }
  save();
}

function allFoods() {
  return [...FOOD_DB, ...state.customFoods];
}

function totals(entries = todayEntries()) {
  return entries.reduce(
    (sum, entry) => {
      sum.calories += entry.calories;
      sum.protein += entry.protein;
      sum.carbs += entry.carbs;
      sum.fat += entry.fat;
      return sum;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

function fmt(value) {
  return Number(value.toFixed(value % 1 ? 1 : 0));
}

function animateCaloriesTo(nextCalories) {
  if (numberAnimation.previousCalories === null) {
    numberAnimation.previousCalories = nextCalories;
    numberAnimation.displayCalories = nextCalories;
    numberAnimation.targetCalories = nextCalories;
    return;
  }
  if (numberAnimation.previousCalories === nextCalories) return;
  if (numberAnimation.targetCalories === nextCalories) return;
  if (numberAnimation.frame) cancelAnimationFrame(numberAnimation.frame);
  const start = numberAnimation.displayCalories ?? numberAnimation.previousCalories;
  const end = nextCalories;
  numberAnimation.targetCalories = nextCalories;
  const startedAt = performance.now();
  const duration = 650;

  function step(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    numberAnimation.displayCalories = start + (end - start) * eased;
    render();
    if (progress < 1) {
      numberAnimation.frame = requestAnimationFrame(step);
      return;
    }
    numberAnimation.previousCalories = end;
    numberAnimation.displayCalories = end;
    numberAnimation.targetCalories = end;
    numberAnimation.frame = null;
  }

  numberAnimation.frame = requestAnimationFrame(step);
}

function icon(name) {
  const icons = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 8v5l3 2"/><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 1.98l.04.04a2 2 0 1 1-2.83 2.83l-.04-.04a1.8 1.8 0 0 0-1.98-.36 1.8 1.8 0 0 0-1.09 1.65V21a2 2 0 1 1-4 0v-.06a1.8 1.8 0 0 0-1.08-1.65 1.8 1.8 0 0 0-1.99.36l-.04.04a2 2 0 1 1-2.83-2.83l.04-.04A1.8 1.8 0 0 0 4.6 15a1.8 1.8 0 0 0-1.65-1.09H3a2 2 0 1 1 0-4h.06A1.8 1.8 0 0 0 4.7 8.83a1.8 1.8 0 0 0-.36-1.99l-.04-.04A2 2 0 0 1 7.13 3.97l.04.04A1.8 1.8 0 0 0 9.15 4.4 1.8 1.8 0 0 0 10.24 2.7V3a2 2 0 1 1 4 0v.06a1.8 1.8 0 0 0 1.09 1.65 1.8 1.8 0 0 0 1.98-.36l.04-.04a2 2 0 1 1 2.83 2.83l-.04.04a1.8 1.8 0 0 0-.36 1.98c.28.67.93 1.09 1.65 1.09H21a2 2 0 1 1 0 4h-.06A1.8 1.8 0 0 0 19.4 15Z"/></svg>',
    breakfast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 18h16"/><path d="M12 6v3"/><path d="m5 11 2 2"/><path d="m19 11-2 2"/><path d="M8 18a4 4 0 0 1 8 0"/></svg>',
    lunch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    dinner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.5 14.5A7.5 7.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/></svg>',
    snack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><circle cx="8.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="12.5" cy="16.5" r=".5" fill="currentColor"/><circle cx="7.5" cy="15.5" r=".5" fill="currentColor"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m6 9 6 6 6-6"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 21c8-1 14-7 16-18-9 2-15 8-16 18Z"/><path d="M5 21c3-5 7-9 12-12"/></svg>',
    water: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z"/></svg>',
    empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M7 10h10"/><path d="M9 14h6"/><path d="M5 6h14l-1 14H6L5 6Z"/><path d="M9 6a3 3 0 0 1 6 0"/></svg>'
  };
  return icons[name];
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function currentMealByTime() {
  const hour = new Date().getHours();
  if (hour < 11) return "Breakfast";
  if (hour < 14) return "Lunch";
  if (hour < 17) return "Snack";
  return "Dinner";
}

function showToast(message, actionLabel = "", action = null) {
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toast = { message, actionLabel, action };
  render();
  state.toastTimer = setTimeout(() => {
    state.toast = null;
    state.toastTimer = null;
    render();
  }, 2000);
}

function logFood(food, meal = "Snack", servings = 1, options = {}) {
  const amount = Number(servings) || 1;
  const entry = {
    id: crypto.randomUUID(),
    date: todayKey(),
    meal,
    name: food.name,
    serving: food.serving,
    servings: amount,
    calories: Math.round(food.calories * amount),
    protein: food.protein * amount,
    carbs: food.carbs * amount,
    fat: food.fat * amount
  };
  state.log.push(entry);
  save();
  render();
  if (options.toast) {
    showToast(`Added ${food.name} to ${mealLabel(meal)}! (+${entry.calories} kcal)`);
  }
}

function deleteEntry(id) {
  const index = state.log.findIndex((entry) => entry.id === id);
  if (index < 0) return;
  const [deleted] = state.log.splice(index, 1);
  state.lastDeleted = { entry: deleted, index };
  save();
  render();
  showToast(`Deleted ${deleted.name}.`, "Undo", () => {
    state.log.splice(Math.min(state.lastDeleted.index, state.log.length), 0, state.lastDeleted.entry);
    state.lastDeleted = null;
    save();
    render();
  });
}

function mealLabel(meal) {
  return meal === "Snack" ? "Snacks" : meal;
}

function mealIcon(meal) {
  return { Breakfast: "breakfast", Lunch: "lunch", Dinner: "dinner", Snack: "snack" }[meal];
}

function renderMealGroup(meal, withDelete = false, collapsible = false) {
  const entries = todayEntries().filter((entry) => entry.meal === meal);
  const total = entries.reduce((sum, entry) => sum + entry.calories, 0);
  const collapsed = collapsible && state.collapsedMeals[meal];
  const titleOpen = collapsible
    ? `<button class="meal-title is-toggle" data-toggle-meal="${meal}" aria-expanded="${!collapsed}">`
    : `<div class="meal-title">`;
  const titleClose = collapsible ? `</button>` : `</div>`;
  return `
    <section class="meal-group ${collapsed ? "is-collapsed" : ""}">
      ${titleOpen}
        <span class="meal-name"><span class="meal-icon">${icon(mealIcon(meal))}</span>${mealLabel(meal)}</span>
        <span class="meal-meta"><span class="meal-total">${total} kcal</span>${collapsible ? `<span class="chevron">${icon("chevron")}</span>` : ""}</span>
      ${titleClose}
      ${
        collapsed
          ? ""
          : entries.length
          ? `<div class="entries">${entries.map((entry) => `
              <div class="entry-shell ${withDelete ? "can-delete" : ""}" ${withDelete ? `data-swipe-id="${entry.id}"` : ""}>
                ${withDelete ? `<div class="swipe-delete-bg">${icon("trash")}<span>Delete</span></div>` : ""}
                <div class="entry">
                  <div>
                    <strong>${entry.name}</strong>
                    <span>${fmt(entry.servings)} x ${entry.serving}</span>
                  </div>
                  <div class="entry-actions">
                    <span class="entry-cal-badge">${entry.calories} kcal</span>
                    ${withDelete ? `<button class="icon-btn" data-delete="${entry.id}" aria-label="Delete ${entry.name}">${icon("trash")}</button>` : ""}
                  </div>
                </div>
              </div>`).join("")}</div>`
          : `<p class="empty">No foods logged yet.</p>`
      }
    </section>`;
}

function renderDashboard() {
  const sum = totals();
  const entries = todayEntries();
  const water = todayWater();
  const goal = Number(state.settings.calorieGoal) || 2000;
  const displayCalories = numberAnimation.displayCalories ?? sum.calories;
  const rawProgress = displayCalories / goal;
  const progress = Math.min(rawProgress, 1);
  const remaining = Math.max(goal - displayCalories, 0);
  const ringClass = rawProgress > 1 ? "over" : rawProgress >= 0.75 ? "warning" : "on-track";
  const circumference = 2 * Math.PI * 82;
  return `
    <div class="dashboard-layout">
      <section class="hero-card">
        <div class="ring-wrap">
          <svg class="ring" viewBox="0 0 200 200" aria-label="Calories consumed progress">
            <circle class="ring-bg" cx="100" cy="100" r="82"></circle>
            <circle class="ring-progress ${ringClass}" cx="100" cy="100" r="82" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference * (1 - progress)}"></circle>
          </svg>
          <div class="ring-center">
            <div class="calories" data-animated-number>${Math.round(remaining)}</div>
            <div class="goal">remaining</div>
            <div class="consumed">${Math.round(displayCalories)} consumed</div>
          </div>
        </div>
        <div class="macro-grid">
          ${macroCard("Protein", sum.protein, state.settings.proteinTarget, "blue")}
          ${macroCard("Carbs", sum.carbs, state.settings.carbsTarget, "orange")}
          ${macroCard("Fat", sum.fat, state.settings.fatTarget, "purple")}
        </div>
      </section>
      <div class="content-grid">
        <section class="panel">
          <h2>Quick Add</h2>
          <div class="chips">${QUICK.map((name) => `<button class="chip" data-quick="${name}">${displayQuickName(name)}</button>`).join("")}</div>
        </section>
        ${renderWaterTracker(water)}
        <section class="panel">
          <h2>Today's Meals</h2>
          ${
            entries.length
              ? `<div class="meal-list">${MEALS.map((meal) => renderMealGroup(meal, false, true)).join("")}</div>`
              : renderEmptyMealsState()
          }
        </section>
      </div>
      ${renderDailySummary(sum, entries.length, goal)}
    </div>`;
}

function renderWaterTracker(water) {
  const target = 8;
  const progress = Math.min(water / target, 1) * 100;
  return `
    <section class="panel water-card">
      <div>
        <h2>Water</h2>
        <p class="empty">${water} / ${target} glasses today</p>
      </div>
      <div class="water-meter" aria-hidden="true"><span style="width: ${progress}%"></span></div>
      <button class="water-add" data-add-water aria-label="Add water glass">${icon("water")}<span>+</span></button>
    </section>`;
}

function renderEmptyMealsState() {
  return `
    <div class="empty-state">
      <div class="empty-illustration">${icon("empty")}</div>
      <p>No meals logged yet today. Tap + to add your first meal!</p>
    </div>`;
}

function renderDailySummary(sum, itemCount, goal) {
  const consumed = Math.round(sum.calories);
  const delta = Math.round(goal - sum.calories);
  const message = delta >= 0
    ? `You have ${delta} calories remaining. Keep going!`
    : `You are ${Math.abs(delta)} calories over your goal today`;
  return `
    <section class="summary-card">
      <h2>Daily Summary</h2>
      <p>You have consumed ${consumed} calories across ${itemCount} items today.</p>
      <strong>${message}</strong>
    </section>`;
}

function macroCard(label, current, target, colorName) {
  const colors = { blue: "var(--blue)", orange: "var(--orange)", purple: "var(--purple)" };
  const progress = Math.min((Number(current) || 0) / (Number(target) || 1), 1) * 100;
  return `
    <div class="macro-card" style="--macro-color: ${colors[colorName]}">
      <div class="macro-label">${label}</div>
      <strong>${fmt(current)}g / ${target}g</strong>
      <div class="macro-bar" aria-hidden="true"><span style="width: ${progress}%"></span></div>
    </div>`;
}

function displayQuickName(name) {
  return name.replace("White ", "").replace("Whole Wheat ", "");
}

function filteredFoods() {
  const query = state.query.trim().toLowerCase();
  return allFoods().filter((food) => {
    const searchable = `${food.name} ${food.category} ${food.serving}`.toLowerCase();
    return searchable.includes(query);
  }).slice(0, 80);
}

function renderAddFood() {
  if (state.addMode === "custom") {
    const draft = state.customDraft;
    return `
      <section class="panel detail-card">
        <div class="detail-header">
          <div>
            <p class="eyebrow">Custom Food</p>
            <h2>Create Custom Food</h2>
          </div>
          <button class="ghost-btn" data-custom-cancel>Back</button>
        </div>
        <form class="form-grid" data-custom-form>
          <div class="form-row"><label for="customName">Food name</label><input id="customName" name="name" value="${draft.name}" required></div>
          <div class="form-row"><label for="customServing">Serving size</label><input id="customServing" name="serving" value="${draft.serving}" required></div>
          <div class="custom-nutrition-grid">
            <div class="form-row"><label for="customCalories">Calories</label><input id="customCalories" name="calories" type="number" min="1" value="${draft.calories}" required></div>
            <div class="form-row"><label for="customProtein">Protein</label><input id="customProtein" name="protein" type="number" min="0" step="0.1" value="${draft.protein}" required></div>
            <div class="form-row"><label for="customCarbs">Carbs</label><input id="customCarbs" name="carbs" type="number" min="0" step="0.1" value="${draft.carbs}" required></div>
            <div class="form-row"><label for="customFat">Fat</label><input id="customFat" name="fat" type="number" min="0" step="0.1" value="${draft.fat}" required></div>
          </div>
          <button class="primary-btn" type="submit">Save Custom Food</button>
        </form>
      </section>`;
  }
  if (state.selectedFood) {
    const food = state.selectedFood;
    const servings = Number(state.servings) || 1;
    return `
      <section class="panel detail-card">
        <div class="detail-header">
          <div>
            <p class="eyebrow">Food Detail</p>
            <h2>${food.name}</h2>
            <p class="detail-meta">${food.category} · ${food.serving}</p>
          </div>
          <button class="ghost-btn" data-back-search>Back</button>
        </div>
        <div class="nutrition-grid">
          <div><strong>${Math.round(food.calories * servings)}</strong><span>kcal</span></div>
          <div><strong>${fmt(food.protein * servings)}g</strong><span>protein</span></div>
          <div><strong>${fmt(food.carbs * servings)}g</strong><span>carbs</span></div>
          <div><strong>${fmt(food.fat * servings)}g</strong><span>fat</span></div>
        </div>
        <div class="form-grid">
          <div class="form-row"><label for="mealType">Meal type</label><select id="mealType">${MEALS.map((meal) => `<option ${state.selectedMeal === meal ? "selected" : ""}>${meal}</option>`).join("")}</select></div>
          <div class="form-row"><label for="servings">Servings</label><input id="servings" type="number" min="0.25" step="0.25" value="${state.servings}"></div>
        </div>
        <button class="primary-btn" data-log-detail>Log Food</button>
      </section>`;
  }
  return `
    <div class="add-layout content-grid">
      <div class="search search-stack">
        <input id="searchFood" type="search" placeholder="Search foods" value="${state.query}" autofocus>
        <button class="ghost-btn create-food-btn" data-custom-open>Create Custom Food</button>
      </div>
      <div class="food-list full-span">
        ${filteredFoods().length ? filteredFoods().map((food, index) => `
          <button class="food-row" data-food-index="${allFoods().indexOf(food)}">
            <div><strong>${food.name}</strong><span>${food.category} · ${food.serving}</span></div>
            <span class="cal-pill">${food.calories} kcal</span>
          </button>`).join("") : `<div class="empty-state no-results"><div class="empty-illustration">${icon("empty")}</div><p>No foods found. Try a different search or create a custom food.</p></div>`}
      </div>
    </div>`;
}

function renderHistory() {
  const sum = totals();
  return `
    <div class="history-layout content-grid">
      <section class="panel full-span">
        <div class="detail-header">
          <h2>Today's Complete Log</h2>
          <button class="ghost-btn" data-clear>Clear All</button>
        </div>
      </section>
      ${MEALS.map((meal) => renderMealGroup(meal, true)).join("")}
      <div class="total-bar full-span"><span>Running total</span><span>${Math.round(sum.calories)} kcal · ${fmt(sum.protein)}P ${fmt(sum.carbs)}C ${fmt(sum.fat)}F</span></div>
    </div>`;
}

function renderSettings() {
  return `
    <div class="settings-grid">
      <section class="setting-card">
        <h2>Daily Goal</h2>
        <div class="form-row"><label for="calorieGoal">Calories</label><input id="calorieGoal" type="number" min="1" value="${state.settings.calorieGoal}"></div>
      </section>
      <section class="setting-card">
        <h2>Macro Targets</h2>
        <div class="macro-inputs">
          <div class="form-row"><label for="proteinTarget">Protein</label><input id="proteinTarget" type="number" min="0" value="${state.settings.proteinTarget}"></div>
          <div class="form-row"><label for="carbsTarget">Carbs</label><input id="carbsTarget" type="number" min="0" value="${state.settings.carbsTarget}"></div>
          <div class="form-row"><label for="fatTarget">Fat</label><input id="fatTarget" type="number" min="0" value="${state.settings.fatTarget}"></div>
        </div>
      </section>
      <section class="setting-card full-span">
        <div class="switch-row">
          <div><h2>Dark Mode</h2><p class="empty">Switch between light and dark themes.</p></div>
          <label class="switch"><input id="darkMode" type="checkbox" ${state.settings.darkMode ? "checked" : ""}><span class="slider"></span></label>
        </div>
      </section>
      <section class="setting-card full-span">
        <div class="detail-header">
          <div><h2>Reset Today</h2><p class="empty">Clear today's logged foods while keeping settings and custom foods.</p></div>
          <button class="ghost-btn danger-btn" data-reset-today>Reset Today</button>
        </div>
      </section>
    </div>`;
}

function currentScreen() {
  if (state.view === "dashboard") return renderDashboard();
  if (state.view === "add") return renderAddFood();
  if (state.view === "history") return renderHistory();
  return renderSettings();
}

function render() {
  document.body.classList.toggle("dark", state.settings.darkMode);
  animateCaloriesTo(totals().calories);
  const dateText = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(new Date());
  app.innerHTML = `
    <main class="shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${icon("leaf")}</div>
          <div><h1>CalTrack</h1><p class="eyebrow">${dateText}</p></div>
        </div>
        <div class="date-pill">${state.view === "dashboard" ? greeting() : titleForView()}</div>
      </header>
      <div class="screen">${currentScreen()}</div>
    </main>
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${navButton("dashboard", "Dashboard")}
      ${navButton("add", "Add Food")}
      ${navButton("history", "History")}
      ${navButton("settings", "Settings")}
    </nav>
    ${state.view === "dashboard" ? `<button class="fab" data-fab-add aria-label="Quick add food">${icon("add")}</button>` : ""}
    ${state.toast ? `<div class="toast" role="status"><span>${state.toast.message}</span>${state.toast.actionLabel ? `<button data-toast-action>${state.toast.actionLabel}</button>` : ""}</div>` : ""}`;
  bindEvents();
}

function titleForView() {
  return { add: "Add Food", history: "Food Log", settings: "Settings" }[state.view];
}

function navButton(view, label) {
  return `<button class="nav-btn ${state.view === view ? "active" : ""}" data-view="${view}" aria-label="${label}">${icon(view === "add" ? "add" : view)}<span>${label}</span></button>`;
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      state.selectedFood = null;
      state.addMode = "search";
      render();
    });
  });
  document.querySelector("[data-fab-add]")?.addEventListener("click", () => {
    state.view = "add";
    state.selectedFood = null;
    render();
  });
  document.querySelectorAll("[data-toggle-meal]").forEach((button) => {
    button.addEventListener("click", () => {
      const meal = button.dataset.toggleMeal;
      state.collapsedMeals[meal] = !state.collapsedMeals[meal];
      render();
    });
  });
  document.querySelectorAll("[data-quick]").forEach((button) => {
    button.addEventListener("click", () => {
      const food = allFoods().find((item) => item.name === button.dataset.quick);
      logFood(food, currentMealByTime(), 1, { toast: true });
    });
  });
  document.querySelector("[data-add-water]")?.addEventListener("click", addWaterGlass);
  document.querySelector("[data-toast-action]")?.addEventListener("click", () => {
    const action = state.toast?.action;
    state.toast = null;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = null;
    if (action) action();
  });
  document.querySelector("#searchFood")?.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
    document.querySelector("#searchFood")?.focus();
  });
  document.querySelectorAll("[data-food-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedFood = allFoods()[Number(button.dataset.foodIndex)];
      state.servings = 1;
      render();
    });
  });
  document.querySelector("[data-custom-open]")?.addEventListener("click", () => {
    state.addMode = "custom";
    state.selectedFood = null;
    render();
  });
  document.querySelector("[data-custom-cancel]")?.addEventListener("click", () => {
    state.addMode = "search";
    render();
  });
  document.querySelector("[data-custom-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.customDraft = {
      name: String(form.get("name")).trim(),
      serving: String(form.get("serving")).trim(),
      calories: String(form.get("calories")).trim(),
      protein: String(form.get("protein")).trim(),
      carbs: String(form.get("carbs")).trim(),
      fat: String(form.get("fat")).trim()
    };
    const food = {
      name: state.customDraft.name,
      category: "Custom",
      serving: state.customDraft.serving,
      calories: Number(state.customDraft.calories) || 0,
      protein: Number(state.customDraft.protein) || 0,
      carbs: Number(state.customDraft.carbs) || 0,
      fat: Number(state.customDraft.fat) || 0
    };
    if (!food.name) {
      showToast("Food name cannot be empty.");
      return;
    }
    if (!food.serving) {
      showToast("Serving size cannot be empty.");
      return;
    }
    if (food.calories <= 0) {
      showToast("Calories must be a positive number.");
      return;
    }
    state.customFoods.push(food);
    state.query = food.name;
    state.addMode = "search";
    state.customDraft = { name: "", serving: "", calories: "", protein: "", carbs: "", fat: "" };
    save();
    render();
    showToast(`Saved ${food.name}.`);
  });
  document.querySelector("[data-back-search]")?.addEventListener("click", () => {
    state.selectedFood = null;
    render();
  });
  document.querySelector("#mealType")?.addEventListener("change", (event) => {
    state.selectedMeal = event.target.value;
  });
  document.querySelector("#servings")?.addEventListener("input", (event) => {
    state.servings = event.target.value;
    render();
  });
  document.querySelector("[data-log-detail]")?.addEventListener("click", () => {
    logFood(state.selectedFood, state.selectedMeal, state.servings);
    state.selectedFood = null;
    state.view = "dashboard";
  });
  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => deleteEntry(button.dataset.delete));
  });
  bindSwipeDeletes();
  document.querySelector("[data-clear]")?.addEventListener("click", () => {
    state.log = state.log.filter((entry) => entry.date !== todayKey());
    save();
    render();
  });
  document.querySelector("[data-reset-today]")?.addEventListener("click", () => {
    if (!confirm("Clear today's food log? Settings and custom foods will be kept.")) return;
    state.log = state.log.filter((entry) => entry.date !== todayKey());
    numberAnimation.previousCalories = 0;
    numberAnimation.displayCalories = 0;
    numberAnimation.targetCalories = 0;
    save();
    render();
    showToast("Today's food log has been reset.");
  });
  ["calorieGoal", "proteinTarget", "carbsTarget", "fatTarget"].forEach((id) => {
    document.querySelector(`#${id}`)?.addEventListener("input", (event) => {
      state.settings[id] = Number(event.target.value);
      save();
    });
  });
  document.querySelector("#darkMode")?.addEventListener("change", (event) => {
    state.settings.darkMode = event.target.checked;
    save();
    render();
  });
}

function bindSwipeDeletes() {
  document.querySelectorAll("[data-swipe-id]").forEach((shell) => {
    let startX = 0;
    let currentX = 0;
    let dragging = false;
    const entry = shell.querySelector(".entry");

    shell.addEventListener("pointerdown", (event) => {
      startX = event.clientX;
      currentX = startX;
      dragging = true;
      shell.setPointerCapture(event.pointerId);
      entry.style.transition = "none";
    });

    shell.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      currentX = event.clientX;
      const delta = Math.min(0, Math.max(currentX - startX, -96));
      entry.style.transform = `translateX(${delta}px)`;
    });

    shell.addEventListener("pointerup", (event) => {
      if (!dragging) return;
      dragging = false;
      shell.releasePointerCapture(event.pointerId);
      entry.style.transition = "";
      const delta = currentX - startX;
      if (delta < -120) {
        deleteEntry(shell.dataset.swipeId);
        return;
      }
      shell.classList.toggle("delete-revealed", delta < -48);
      entry.style.transform = "";
    });

    shell.addEventListener("pointercancel", () => {
      dragging = false;
      entry.style.transition = "";
      entry.style.transform = "";
    });
  });
}

initializeToday();
render();
