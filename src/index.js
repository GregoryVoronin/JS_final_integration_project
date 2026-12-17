import { processUserRequest } from "./services/recommendationService.js";

async function main() {
    const authenticatedUserId = 1;
    const dishTitle = "шашлык";

    const userRequest = {
        userId: authenticatedUserId,
        dish: dishTitle
    };

    console.log("Запуск Smart Shop Assistant...");
    console.log("Пользователь:", authenticatedUserId);
    console.log("Блюдо:", dishTitle);

    try {
        const data = await processUserRequest(userRequest);

        console.log("Рекомендация получена успешно:");
        console.log(data);

    } catch (error) {
        console.error("Ошибка при обработке запроса:");

        if (error.response) {
            console.error("Ошибка сервера:", error.response.status);
        } else if (error.request) {
            console.error("Нет ответа от сервера");
        } else {
            console.error("Ошибка запроса:", error.message);
        }
    }
}

main();
