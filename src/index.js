import { processUserRequest } from "./services/recommendationService.js";

async function main() {
    const authenticatedUserId = 1;
    const dishTitle = "борщ";

    const userRequest = {
        userId: authenticatedUserId,
        dish: dishTitle
    }

    try {
        console.log(await processUserRequest(userRequest));
    } catch (error) {
        console.error("Ошибка:", error.message);
    }
}

main();