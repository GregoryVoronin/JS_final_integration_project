import { validateUserRequest } from "../validators/requestValidator.js";
import { getBasePromptByRole } from "../prompts/rolePrompts.js";
import { createPrompt } from "../prompts/promptBuilder.js";
import { getUserById } from "../repositories/userRepository.js";
import { getIngredients } from "../repositories/recipeRepository.js";
import { getProducts } from "./productService.js";
import { askAi } from "./aiService.js";


// TODO: написать обработку ошибок
export async function processUserRequest(userRequest) {
    try {
        validateUserRequest(userRequest);

        const user = await getUserById(userRequest.userId);
        const basePrompt = getBasePromptByRole(user);

        const [ingredients, products] = await Promise.all([
            getIngredients(userRequest.dish),
            getProducts()
        ]);

        const prompt = createPrompt(basePrompt, userRequest.dish, ingredients, products);
        return await askAi(prompt);
    } catch (error) {
        throw new Error(`Не удалось получить рекомендацию: ${error.message}`, { cause: error });
    }
}