// Question 1
let number1 = 12.6;
console.log("Q1:", Math.round(number1));


// Question 2
let number2 = 8.9;
console.log("Q2:", Math.floor(number2));


// Question 3
let number3 = 5.2;
console.log("Q3:", Math.ceil(number3));


// Question 4
let number4 = 7.6;

console.log("Q4 Math.round:", Math.round(number4));
console.log("Q4 Math.floor:", Math.floor(number4));
console.log("Q4 Math.ceil:", Math.ceil(number4));


// Question 5
let randomNumber = Math.random();
console.log("Q5:", randomNumber);


// Question 6
let random1To10 = Math.floor(Math.random() * 10) + 1;
console.log("Q6:", random1To10);


// Question 7
let diceNumber = Math.floor(Math.random() * 6) + 1;
console.log("Q7 Dice:", diceNumber);


// Question 8
let random1To100 = Math.floor(Math.random() * 100) + 1;

console.log("Q8 Number:", random1To100);

if (random1To100 > 50) {
    console.log("Number is greater than 50");
} else {
    console.log("Number is 50 or less");
}