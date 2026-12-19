export function division(a, b) {
    if (b === 0) {
        console.log("Ошибка! Делить на ноль нельзя.");
        return null;
    }

    let result = a / b;

    console.log("Результат деления:", result);

    return result;
}