const MIN_LENGTH = 2;
const MAX_LENGTH = 100;

// Буквы любого языка, цифры, пробел и знаки, которые встречаются в названиях блюд
const ALLOWED_CHARACTERS = /^[\p{L}\p{M}\p{N} \-–'’"«»,.()&/%]+$/u;

export function validateDishTitle(dishTitle) {
    if (typeof dishTitle !== "string") {
        throw new Error("Название блюда должно быть строкой");
    }

    const title = dishTitle.trim();

    if (title === "") {
        throw new Error("Название блюда не может быть пустым");
    }

    if (title.length < MIN_LENGTH || title.length > MAX_LENGTH) {
        throw new Error(`Название блюда должно содержать от ${MIN_LENGTH} до ${MAX_LENGTH} символов`);
    }

    if (!/\p{L}/u.test(title)) {
        throw new Error("Название блюда должно содержать буквы");
    }

    if (!ALLOWED_CHARACTERS.test(title)) {
        throw new Error("Название блюда содержит недопустимые символы");
    }
}
