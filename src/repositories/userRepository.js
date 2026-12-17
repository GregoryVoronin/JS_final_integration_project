import { readFile } from "fs/promises";
import path from "node:path";


export async function getUserById(userId) {
    // Возвращает текст файла как string
    const filePath = path.join(import.meta.dirname, "../../database/users.json");
        const content = await readFile(filePath, "utf-8");

    // TODO: Преобразовать текст в объект и вернуть user с заданном id
    // В противном случае выкинуть Error

    const data = JSON.parse(content);
    const user = data.users.find((item) => item.id === userId);

    if (!user) {
        throw new Error(`Пользователь с id ${userId} не найден`);
    }

    return user;
}

// отладка console.log(await getUserById(32)) // отладка