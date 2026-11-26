"use strict";

const ui = Object.fromEntries([...document.querySelectorAll("[id]")].map((element) => [element.id, element]));
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const storageKey = "kuehlschrank-kochbuch.ingredients.v1";
const ingredientButtons = new Map();
const groupControls = new Map();
const pantry = loadPantry();
const dialog = ui["recipe-dialog"];
let group = Object.keys(INGREDIENT_GROUPS)[0];
let filter = "all";

function loadPantry() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(saved)) {
      return new Set(saved.filter((id) => typeof id === "string" && Object.hasOwn(INGREDIENTS, id)));
    }
  } catch {
    // The pantry remains usable when this browser cannot read its storage.
  }
  return new Set();
}

function savePantry() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...pantry]));
  } catch {
    // The current selection remains available until this page closes.
  }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function animateIn(element, distance = 6) {
  if (motionPreference.matches || !element.animate) return;
  for (const animation of element.getAnimations()) animation.cancel();
  element.animate(
    [{ opacity: 0.8, transform: `translateY(${distance}px)` }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 225, easing: "cubic-bezier(.2,.7,.25,1)" },
  );
}

function setGroup(name, animate = true) {
  group = name;
  for (const [key, { button, panel }] of groupControls) {
    button.setAttribute("aria-pressed", String(key === name));
    panel.hidden = key !== name;
  }
  if (animate) animateIn(groupControls.get(name).panel, 4);
}

function buildPantry() {
  for (const [index, [name, ingredients]] of Object.entries(INGREDIENT_GROUPS).entries()) {
    const groupButton = element("button", name, "group-button");
    groupButton.type = "button";
    const panel = element("div", "", "ingredients");
    panel.id = `group-${index}`;
    panel.setAttribute("role", "group");
    panel.setAttribute("aria-label", name);
    groupButton.setAttribute("aria-controls", panel.id);
    groupButton.addEventListener("click", () => {
      if (group !== name) setGroup(name);
    });
    groupControls.set(name, { button: groupButton, panel });
    ui.groups.append(groupButton);

    for (const [id, label] of Object.entries(ingredients)) {
      const button = element("button", label, "chip");
      button.type = "button";
      button.dataset.ingredient = id;
      button.addEventListener("click", () => {
        if (pantry.has(id)) pantry.delete(id);
        else pantry.add(id);
        savePantry();
        render();
      });
      ingredientButtons.set(id, button);
      panel.append(button);
    }
    ui["pantry-groups"].append(panel);
  }
  setGroup(group, false);
}

function openRecipe(recipe) {
  if (dialog.open) return;
  ui["detail-title"].textContent = recipe.title;
  ui["detail-meta"].textContent = `${recipe.minutes} Min. · 2 Portionen`;
  ui["detail-ingredients"].replaceChildren(...Object.entries(recipe.ingredients).map(([id, amount]) => {
    const item = element("li", "", "ingredient-line");
    item.append(element("span", INGREDIENTS[id], "ingredient-name"), element("span", amount, "amount"));
    if (pantry.size && !pantry.has(id)) item.append(element("small", "Fehlt", "ingredient-missing"));
    return item;
  }));
  ui["detail-steps"].replaceChildren(...recipe.steps.map((step) => element("li", step)));
  dialog.showModal();
  dialog.scrollTop = 0;
}

function matchLabel(missing) {
  if (pantry.size === 0) return "Zutaten";
  if (missing.length === 0) return "Alles da";
  return missing.length === 1 ? "1 Zutat fehlt" : `${missing.length} Zutaten fehlen`;
}

function buildRecipeCard({ recipe, missing }) {
  const card = element("article", "", "recipe");
  const details = element("button", "Rezept ansehen", "detail-button");
  details.type = "button";
  details.setAttribute("aria-label", `Rezept ansehen: ${recipe.title}`);
  details.addEventListener("click", () => openRecipe(recipe));

  const status = element("div", "", "match");
  status.dataset.state = pantry.size === 0 ? "unselected" : missing.length === 0 ? "ready" : "missing";
  status.append(element("p", matchLabel(missing), "match-label"));
  if (missing.length) {
    status.append(element("p", missing.map((id) => INGREDIENTS[id]).join(", "), "match-ingredients"));
  }
  card.dataset.recipe = recipe.id;
  card.append(
    element("p", `${recipe.type} · ${recipe.minutes} Min.`, "recipe-meta"),
    element("h3", recipe.title),
    element("p", recipe.description, "description"),
    status,
    details,
  );
  return card;
}

function render({ animate = true } = {}) {
  for (const [id, button] of ingredientButtons) {
    button.setAttribute("aria-pressed", String(pantry.has(id)));
  }
  ui["ingredient-count"].textContent = `${pantry.size} ausgewählt`;
  ui.clear.disabled = pantry.size === 0;
  ui.selection.hidden = pantry.size === 0;
  ui.selection.textContent = [...pantry].map((id) => INGREDIENTS[id]).join(", ");
  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  const matches = matchRecipes(RECIPES, pantry, filter);
  ui["results-count"].textContent = `${matches.length} ${matches.length === 1 ? "Rezept" : "Rezepte"}`;
  ui.recipes.replaceChildren(...matches.map(buildRecipeCard));
  ui.empty.hidden = matches.length > 0;
  if (animate) animateIn(matches.length ? ui.recipes : ui.empty);
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    if (filter === button.dataset.filter) return;
    filter = button.dataset.filter;
    render();
  });
}
ui.clear.addEventListener("click", () => {
  pantry.clear();
  savePantry();
  render();
  groupControls.get(group).button.focus({ preventScroll: true });
});
ui["show-all"].addEventListener("click", () => {
  filter = "all";
  render();
  filterButtons[0].focus();
});

const featuredRecipe = RECIPES.find((recipe) => recipe.id === "gurkenbrot");
if (featuredRecipe) {
  ui.featured.hidden = false;
  ui.featured.addEventListener("click", () => openRecipe(featuredRecipe));
}

dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const { top, left, bottom, right } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    dialog.close();
  }
});

buildPantry();
render({ animate: false });
