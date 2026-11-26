const assert = require("node:assert/strict");
const test = require("node:test");
const matchRecipes = require("./matcher.js");
const { RECIPES, INGREDIENTS } = require("./recipes.js");

test("the twelve recipes use distinct IDs and selectable ingredients", () => {
  assert.equal(RECIPES.length, 12);
  assert.equal(new Set(RECIPES.map((recipe) => recipe.id)).size, 12);
  for (const recipe of RECIPES) {
    assert.ok(recipe.steps.length > 0);
    for (const id of Object.keys(recipe.ingredients)) assert.ok(Object.hasOwn(INGREDIENTS, id), id);
  }
});

test("ready results require every ingredient and are ordered by cooking time", () => {
  const pantry = new Set(["brot", "tomaten", "kaese", "gurke", "feta", "joghurt"]);
  const results = matchRecipes(RECIPES, pantry, "ready");
  assert.deepEqual(results.map(({ recipe }) => recipe.id), ["gurkenbrot", "tomatenbrot"]);
  assert.ok(results.every(({ missing }) => missing.length === 0));
});

test("almost-ready recipes list their missing ingredients and sort behind ready recipes", () => {
  const pantry = new Set(["brot", "tomaten", "kaese"]);
  const results = matchRecipes(RECIPES, pantry, "almost");
  assert.equal(results[0].recipe.id, "tomatenbrot");
  assert.deepEqual(results[0].missing, []);
  assert.ok(results.every(({ missing }) => missing.length <= 2));
  assert.deepEqual(matchRecipes(RECIPES, new Set(), "ready"), []);
  assert.equal(matchRecipes(RECIPES, new Set()).length, 12);
});
