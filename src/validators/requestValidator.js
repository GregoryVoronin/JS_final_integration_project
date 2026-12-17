import { validateDishTitle } from "./dishValidator.js";

export function validateUserRequest(userRequest) {
    if (typeof userRequest !== "object" || userRequest === null || Array.isArray(userRequest)) {
        throw new Error("Запрос должен быть объектом");
    }

    const { userId, dish } = userRequest;

    if (userId === undefined) {
        throw new Error("В запросе не указан userId");
    }

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("userId должен быть целым положительным числом");
    }

    if (dish === undefined) {
        throw new Error("В запросе не указано блюдо (dish)");
    }

    validateDishTitle(dish);
}
