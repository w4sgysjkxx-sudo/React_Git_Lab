
export function inputNumbers() {
    let a = Number(prompt("Введите первое число:"));
    let b = Number(prompt("Введите второе число:"));

    if (isNaN(a) || isNaN(b)) {
        console.log("Ошибка! Введите числа.");
        return null;
    }

    console.log("Первое число:", a);
    console.log("Второе число:", b);

    return { a, b };
}
