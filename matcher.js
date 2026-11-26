"use strict";

function matchRecipes(recipes, pantry, filter = "all") {
  const maximumMissing = filter === "ready" ? 0 : filter === "almost" ? 2 : Infinity;
  return recipes
    .map((recipe) => ({ recipe, missing: Object.keys(recipe.ingredients).filter((key) => !pantry.has(key)) }))
    .filter(({ missing }) => missing.length <= maximumMissing)
    .sort((a, b) => a.missing.length - b.missing.length
      || a.recipe.minutes - b.recipe.minutes
      || a.recipe.title.localeCompare(b.recipe.title, "de"));
}

if (typeof module === "object" && module.exports) module.exports = matchRecipes;
