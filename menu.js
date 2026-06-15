alert("Welcome to JS and Let's add 2 numbers");

let firstInput = prompt("Enter first number:");

let secondInput = prompt("Enter second number:");

let num1 = Number(firstInput);
let num2 = Number(secondInput);

let sum = num1 + num2;
let subtraction = num1 - num2;

let percentage = (num1 / num2) * 100;

alert(
    "Calculated Results:\n" +
    "Sum: " + sum + "\n" +
    "Subtraction: " + subtraction + "\n" +
    "Percentage: " + percentage + "%"
);
