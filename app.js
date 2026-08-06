// ==========================
// Array Methods Assignment
// Name: Muhammad Arman
// ==========================


// ==========================
// 1. PUSH METHOD
// ==========================

// Example 1
let fruits = ["Apple", "Banana"];
fruits.push("Mango");
console.log("Push Example 1:", fruits);

// Example 2
let numbers = [10, 20];
numbers.push(30, 40);
console.log("Push Example 2:", numbers);


// ==========================
// 2. POP METHOD
// ==========================

// Example 1
let colors = ["Red", "Green", "Blue"];
colors.pop();
console.log("Pop Example 1:", colors);

// Example 2
let cities = ["Karachi", "Lahore", "Islamabad"];
cities.pop();
console.log("Pop Example 2:", cities);


// ==========================
// 3. UNSHIFT METHOD
// ==========================

// Example 1
let animals = ["Cat", "Dog"];
animals.unshift("Lion");
console.log("Unshift Example 1:", animals);

// Example 2
let days = ["Tuesday", "Wednesday"];
days.unshift("Monday");
console.log("Unshift Example 2:", days);


// ==========================
// 4. SHIFT METHOD
// ==========================

// Example 1
let months = ["January", "February", "March"];
months.shift();
console.log("Shift Example 1:", months);

// Example 2
let bikes = ["Honda", "Yamaha", "Suzuki"];
bikes.shift();
console.log("Shift Example 2:", bikes);


// ==========================
// 5. SPLICE METHOD
// ==========================

// Example 1
let subjects = ["Math", "English", "Science"];
subjects.splice(1, 1, "Computer");
console.log("Splice Example 1:", subjects);

// Example 2
let cars = ["BMW", "Audi", "Toyota"];
cars.splice(2, 0, "Honda");
console.log("Splice Example 2:", cars);


// ==========================
// 6. SLICE METHOD
// ==========================

// Example 1
let flowers = ["Rose", "Lily", "Tulip", "Sunflower"];
let flowerResult = flowers.slice(1, 3);
console.log("Slice Example 1:", flowerResult);

// Example 2
let programming = ["HTML", "CSS", "JavaScript", "React"];
let progResult = programming.slice(0, 2);
console.log("Slice Example 2:", progResult);