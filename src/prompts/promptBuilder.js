// export function createPrompt(basePrompt, dishTitle, mandatoryIngredients, products) {
//     // TODO: Вернуть итоговый промпт, который должен быть отправлен ИИ
//     // Промпт должен включать:
//     // - базовый промпт
//     // - название желаемого блюда
//     // - обязательные ингредиенты
//     // - cписок продуктов, имеющихся в продаже в магазине
// }




export function createPrompt(basePrompt, dishTitle, mandatoryIngredients, products) {
    return `
        ${basePrompt}

        Название блюда: ${dishTitle}

        Обязательные ингредиенты:
        ${mandatoryIngredients.join(", ")}

        Доступные продукты в магазине:
        ${JSON.stringify(products)}
    `;
}