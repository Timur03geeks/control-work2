let test = Number(prompt("Введите баллы за тест (0-50):"));
let homework = Number(prompt("Введите баллы за домашнее задание (0-30):"));
let attendance = Number(prompt("Введите баллы за посещаемость (0-20):"));

if (isNaN(test) || isNaN(homework) || isNaN(attendance)) {
    console.log("Ошибка: нужно вводить только числа!");
} 
else if (test < 0 || homework < 0 || attendance < 0) {
    console.log("Ошибка: баллы не могут быть отрицательными!");
} 
else if (test > 50 || homework > 30 || attendance > 20) {
    console.log("Ошибка: превышены максимальные баллы!");
} 
else {
    let total = test + homework + attendance;

    let grade;

    if (total >= 90) {
        grade = "Отлично";
    } else if (total >= 75) {
        grade = "Хорошо";
    } else if (total >= 60) {
        grade = "Удовлетворительно";
    } else {
        grade = "Неудовлетворительно";
    }

    console.log("Общий балл: " + total);
    console.log("Оценка: " + grade);
}


var numbers = [5, 12, 8, 130, 44, 2, 91];

var sum = 0;
var max = numbers[0];
var min = numbers[0];
var greaterThan10 = [];
var count = 0;

for (var i = 0; i < numbers.length; i++) {
    var num = numbers[i];

    sum += num;

    if (num > max) {
        max = num;
    }

    if (num < min) {
        min = num;
    }

    if (num > 10) {
        greaterThan10.push(num);
        count++;
    }
}

console.log("Числа больше 10:", greaterThan10);
console.log("Сумма всех чисел:", sum);
console.log("Максимальное число:", max);
console.log("Минимальное число:", min);
console.log("Количество чисел больше 10:", count);