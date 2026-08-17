// ===============================
// Q1: Check if "Usman" exists
// ===============================

let students1 = ["Ali", "Hassan", "Usman", "Bilal"];

let found1 = false;

for (let i = 0; i < students1.length; i++) {
    if (students1[i] === "Usman") {
        found1 = true;
        break;
    }
}

if (found1) {
    console.log("Usman is found.");
} else {
    console.log("Usman is not found.");
}


// ===============================
// Q2: Search for 40
// ===============================

let numbers2 = [10, 20, 30, 40, 50, 60];

let found2 = false;

for (let i = 0; i < numbers2.length; i++) {
    if (numbers2[i] === 40) {
        found2 = true;
        break;
    }
}

console.log(found2);


// ===============================
// Q3: Positive or Negative
// ===============================

let numbers3 = [10, -5, 20, -8, 30, -2, 40];

for (let i = 0; i < numbers3.length; i++) {
    if (numbers3[i] > 0) {
        console.log("Positive: " + numbers3[i]);
    } else {
        console.log("Negative: " + numbers3[i]);
    }
}


// ===============================
// Q4: Pass or Fail
// ===============================

let marks = [85, 45, 72, 30, 90, 55];

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 50) {
        console.log(marks[i] + " - Pass");
    } else {
        console.log(marks[i] + " - Fail");
    }
}


// ===============================
// Q5: Reverse Loop
// ===============================

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


// ===============================
// Q6: Nested For Loops
// ===============================

for (let i = 3; i <= 5; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + " " + j);
    }

    console.log("");
}


// ===============================
// Q7: Students with Subjects
// ===============================

let students7 = ["Naeem", "Hassan", "Ahmed"];

let subjects = ["HTML", "CSS", "JavaScript"];

for (let i = 0; i < students7.length; i++) {
    for (let j = 0; j < subjects.length; j++) {
        console.log(students7[i] + " - " + subjects[j]);
    }

    console.log("");
}