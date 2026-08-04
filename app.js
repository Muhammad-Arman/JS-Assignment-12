// =======================
// Question 1
// =======================

let age = 20;
let hasCNIC = true;

if (age >= 18 || age === 20) {
    console.log("Yeah, you are adult!");

    if (hasCNIC === true) {
        console.log("Do you have CNIC, you are eligible to vote");
    }
}


// =======================
// Question 2
// =======================

let username = "Arman";
let password = "12345";

if (username.toLowerCase() === "arman") {
    console.log("Username: arman");

    if (password === "12345") {
        console.log("Password: 12345");
    }
}


// =======================
// Question 3
// =======================

let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn === true) {
    if (isAdmin === true) {
        console.log("Admin Panel Open");
    }
}


// =======================
// Question 4
// =======================

let marks = 90;
let interview = true;

if (marks >= 80) {
    if (interview === true) {
        console.log("Congratulations!");
        console.log("Admission Confirmed.");
    }
}