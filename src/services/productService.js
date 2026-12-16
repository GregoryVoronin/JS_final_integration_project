import axios from "axios";

const PRODUCTS_URL = "https://js-course-app-o5ewu.ondigitalocean.app/products";

export async function getProducts() {
    // TODO: Получить список доступных продуктов в магазине по ссылке
    // https://js-course-app-o5ewu.ondigitalocean.app/products
    // и вернуть этот массив продуктов
    let response;
    try {
        response = await axios.get(PRODUCTS_URL, { timeout: 10000 });
    } catch (error) {
        throw new Error(`Не удалось получить продукты магазина: ${error.message}`, { cause: error });
    }
    return response.data;
}