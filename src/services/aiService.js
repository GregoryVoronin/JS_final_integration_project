import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

export async function askAi(prompt) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("Не найден GEMINI_API_KEY в файле .env");
    }

    const ai = new GoogleGenAI({ apiKey });
    let response;

    try {
        response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    } catch (error) {
        throw new Error(`Ошибка запроса к Gemini: ${error.message}`, { cause: error });
    }

    if (!response.text) {
        throw new Error("Gemini вернул пустой ответ");
    }

    return response.text;
}