import { readFile } from "fs/promises";
import { validateDishTitle } from "../validators/dishValidator.js";
import path from "node:path";

export async function getIngredients(dishTitle) {
    validateDishTitle(dishTitle);

    const filePath = path.join(import.meta.dirname, "../../database/recipes.json");
    const content = await readFile(filePath, "utf-8");

    const data = JSON.parse(content);
    const listOfRecipes = data.recipes;

    for (const recipe of listOfRecipes) {
        if (dishTitle === recipe.title) {
            return recipe.products;
        }
    }

    return [];
}

// console.log(await getIngredients("бор")); // отладка 