// export function getBasePropmtByRole(user) {
//     // TODO: Написать и вернуть для USER и ADMIN базовый промпт, который должен быть отправлен ИИ
// }

export function getBasePromptByRole(user) {
    if (user.role === "USER") { //true
        return "Предложи список продуктов, необходимых для приготовления блюда , которые есть в магазине.";
    } if (user.role === "ADMIN") {
        return "Определи, каких продуктов не хватает в магазине для приготовления блюда и какие необходимо закупить.";
    } else {
        return Error("Неизвестная роль пользователя");
    }
}