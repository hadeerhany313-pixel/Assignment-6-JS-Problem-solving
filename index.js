// Question 1: Personalized Greeting

// let name = prompt("Enter your name:");
// let age = Number(prompt("Enter your age:"));
// let birthYear = 2026 - age;
// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


// Question 2: Currency Converter

// let egp = Number(prompt("Enter amount in EGP:"));
// let usd = egp / 47.22;
// let eur = egp / 54.35;
// let gbp = egp / 61.95;
// console.log("USD: " + usd);
// console.log("EUR: " + eur);
// console.log("GBP: " + gbp);


// Question 3: Even or Odd Checker

// let num = Number(prompt("Enter a number:"));
// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }


// Question 4: Time of Day Greeting

// let hour = Number(prompt("Enter the hour (1-12):"));
// let period = prompt("Enter AM or PM:");

// if (period == "AM") {
//     console.log("Good morning!");
// } else if (hour >= 1 && hour < 6) {
//     console.log("Good afternoon!");
// } else if (period == "PM") {
//     console.log("Good evening!");
// } else {
//     console.log("Invalid time");
// }


// Question 5: Average Score Calculator

// let score1 = Number(prompt("Enter first score:"));
// let score2 = Number(prompt("Enter second score:"));
// let score3 = Number(prompt("Enter third score:"));
// let average = (score1 + score2 + score3) / 3;
// console.log("Average: " + average);

// if (average >= 50) {
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }


// Question 6: Simple Calculator

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /):");

// switch (operator) {
//     case "+":
//         console.log(num1 + num2);
//         break;
//     case "-":
//         console.log(num1 - num2);
//         break;
//     case "*":
//         console.log(num1 * num2);
//         break;
//     case "/":
//         console.log(num1 / num2);
//         break;
//     default:
//         console.log("Invalid operator");
// }


// Question 7: Multiplication Table

// let num = Number(prompt("Enter a number:"));
// for (let i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }


// Question 8: Even Numbers Printer

// for (let i = 2; i <= 10; i += 2) {
//     console.log(i);
// }


// Question 9: Factorial Calculator

// let factorial = 1;
// for (let i = 1; i <= 5; i++) {
//     factorial = factorial * i;
// }
// console.log(factorial);


// Question 10: Smallest Integer Finder

// let n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);


// Question 11: Value Swapper

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1 = " + num1);
// console.log("After Swapping: num2 = " + num2);


// Question 12: Movie Access Checker

// let age = Number(prompt("Enter your age:"));
// let hasTicket = prompt("Do you have a ticket? yes or no");

// if (age >= 18 || hasTicket == "yes") {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }


// Question 13: Largest Number Finder

// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));

// if (a >= b) {
//     if (a >= c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b >= c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }


// Question 14: Salary Calculator

// let hours = Number(prompt("Enter working hours:"));
// let rate = Number(prompt("Enter hourly rate:"));
// let regular = 40 * rate;
// let overtime = 0;

// if (hours > 40) {
//     overtime = (hours - 40) * rate * 1.5;
//     regular = 40 * rate;
// } else {
//     regular = hours * rate;
// }

// console.log("Regular: " + regular);
// console.log("Overtime: " + overtime);
// console.log("Total: " + (regular + overtime));


// Question 15: BMI Calculator

// let weight = Number(prompt("Enter your weight:"));
// let height = Number(prompt("Enter your height:"));
// let bmi = weight / (height * height);

// console.log("BMI: " + bmi);

// if (bmi < 18.5) {
//     console.log("Underweight");
// } else if (bmi < 25) {
//     console.log("Normal");
// } else if (bmi < 30) {
//     console.log("Overweight");
// } else {
//     console.log("Obese");
// }


// Question 16: Shopping Cart Total

// let amount = Number(prompt("Enter purchase amount:"));
// let tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// let total = amount + tax - discount;

// console.log("Subtotal: " + amount);
// console.log("Tax: " + tax);
// console.log("Discount: " + discount);
// console.log("Final: " + total);


// Question 17: ATM Simulator

// let balance = 500;
// let operation = Number(prompt("Enter 1 for Balance, 2 for Withdraw, 3 for Deposit:"));

// switch (operation) {
//     case 1:
//         console.log("Your balance is: " + balance);
//         break;

//     case 2:
//         let withdraw = Number(prompt("Enter amount:"));
//         balance = balance - withdraw;
//         console.log("New balance: " + balance);
//         break;

//     case 3:
//         let deposit = Number(prompt("Enter amount:"));
//         balance = balance + deposit;
//         console.log("New balance: " + balance);
//         break;

//     default:
//         console.log("Invalid operation");
// }


// Question 18: FizzBuzz

// for (let i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     } else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }


// Question 19: Star Pattern Printer

// let rows = Number(prompt("Enter number of rows:"));

// for (let i = 1; i <= rows; i++) {
//     let stars = "";
//     for (let j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }
//     console.log(stars);
// }


// Question 20: Sum of Digits

// let num = prompt("Enter a number:");
// let sum = 0;

// for (let i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);