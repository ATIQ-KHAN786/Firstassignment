// ==========================================
// Frontend Hackathon - JavaScript Part
// Student: Atiq Ur Rahman
// ==========================================

// ---------- Section A: Variables & Operators ----------

// Q1. Student Information
let studentName = "Atiq Ur Rahman";
let studentAge = 20;
let courseName = "Frontend Development";
let isEnrolled = true;

console.log("--- Q1: Student Information ---");
console.log("Name:", studentName);
console.log("Age:", studentAge);
console.log("Course:", courseName);
console.log("Enrolled:", isEnrolled);

// Q2. Shopping Bill Calculator
let laptopPrice = 80000;
let mousePrice = 2000;
let keyboardPrice = 3000;
let totalBill = laptopPrice + mousePrice + keyboardPrice;
let discount = 5000;
let finalAmount = totalBill - discount;

console.log("\n--- Q2: Shopping Bill ---");
console.log("Total Bill:", totalBill);
console.log("Discount:", discount);
console.log("Final Payable Amount:", finalAmount);

// Q3. Operators Practice
let num1 = 20;
let num2 = 6;

console.log("\n--- Q3: Operators ---");
console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);

// ---------- Section B: Conditional Statements ----------

// Q4. Even or Odd
let checkNumber = 7;
console.log("\n--- Q4: Even or Odd ---");
if (checkNumber % 2 === 0) {
  console.log(checkNumber + " is Even");
} else {
  console.log(checkNumber + " is Odd");
}

// Q5. Positive, Negative or Zero
let myNumber = -5;
console.log("\n--- Q5: Positive / Negative / Zero ---");
if (myNumber > 0) {
  console.log(myNumber + " is Positive");
} else if (myNumber < 0) {
  console.log(myNumber + " is Negative");
} else {
  console.log("Number is Zero");
}

// Q6. Student Grading System
let marks = 85;
let grade;
console.log("\n--- Q6: Grading System ---");
if (marks >= 90) grade = "A+";
else if (marks >= 80) grade = "A";
else if (marks >= 70) grade = "B";
else if (marks >= 60) grade = "C";
else if (marks >= 50) grade = "D";
else grade = "Fail";
console.log("Marks:", marks, "| Grade:", grade);

// Q7. Login Authentication
let username = "atiq123";
let password = "12345";
let correctUsername = "atiq123";
let correctPassword = "12345";

console.log("\n--- Q7: Login ---");
if (username === correctUsername && password === correctPassword) {
  console.log("Login Successful");
} else {
  console.log("Invalid Credentials");
}

// Q8. Find the Largest Number
let a = 15, b = 42, c = 28;
let largest;
console.log("\n--- Q8: Largest Number ---");
if (a >= b && a >= c) largest = a;
else if (b >= a && b >= c) largest = b;
else largest = c;
console.log("Largest Number is:", largest);

// Q9. Discount Calculator
let shoppingAmount = 12000;
let discountPercent = 0;
console.log("\n--- Q9: Discount Calculator ---");
if (shoppingAmount > 10000) discountPercent = 20;
else if (shoppingAmount > 5000) discountPercent = 10;
else discountPercent = 0;

let discountAmount = (shoppingAmount * discountPercent) / 100;
let payableAmount = shoppingAmount - discountAmount;
console.log("Shopping:", shoppingAmount);
console.log("Discount:", discountPercent + "%");
console.log("Final Payable:", payableAmount);

// ---------- Section C: Arrays ----------

// Q10. Student Names
let studentNames = ["Atiq", "Bilal", "Sara", "Ali", "Fatima"];
console.log("\n--- Q10: Student Names ---");
console.log("Original Array:", studentNames);
studentNames.push("Usman"); // Add at end
console.log("After Adding:", studentNames);
studentNames.pop(); // Remove last
console.log("After Removing Last:", studentNames);

// Q11. Product Prices
let productPrices = [500, 1200, 800, 2000, 1500];
let totalPrice = 0;
for (let i = 0; i < productPrices.length; i++) {
  totalPrice += productPrices[i];
}
console.log("\n--- Q11: Product Prices ---");
console.log("Prices:", productPrices);
console.log("Total Price:", totalPrice);

// Q12. Array Modification - Cities
let cities = ["Peshawar", "Lahore", "Karachi", "Islamabad", "Quetta"];
console.log("\n--- Q12: Cities ---");
cities.unshift("Mardan"); // Add at beginning
cities.shift(); // Remove first
cities.push("Swat"); // Add at end
console.log("Final Array:", cities);

// ---------- Section D: Objects ----------

// Q13. Student Object
let student = {
  name: "Atiq Ur Rahman",
  age: 20,
  course: "Frontend Development",
  marks: 85
};
console.log("\n--- Q13: Student Object ---");
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("Marks:", student.marks);

// Q14. Product Object
let product = {
  productName: "Laptop",
  price: 80000,
  quantity: 2,
  category: "Electronics"
};
console.log("\n--- Q14: Product Object ---");
console.log(product);

// Q15. Array of Student Objects
let studentsList = [
  { name: "Atiq", age: 20, marks: 85 },
  { name: "Bilal", age: 21, marks: 78 },
  { name: "Sara", age: 19, marks: 92 }
];
console.log("\n--- Q15: Array of Students ---");
for (let i = 0; i < studentsList.length; i++) {
  console.log(studentsList[i].name, "- Age:", studentsList[i].age, "- Marks:", studentsList[i].marks);
}

// ---------- Section E: Loops ----------

// Q16. Print Numbers 1 to 20
console.log("\n--- Q16: 1 to 20 ---");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

// Q17. Even Numbers 1 to 50
console.log("\n--- Q17: Even Numbers 1 to 50 ---");
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) console.log(i);
}

// Q18. Multiplication Table
let tableNumber = 5;
console.log("\n--- Q18: Table of " + tableNumber + " ---");
for (let i = 1; i <= 10; i++) {
  console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}

// Q19. Sum of Numbers 1 to 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("\n--- Q19: Sum 1 to 100 ---");
console.log("Sum:", sum);

// Q20. Reverse Counting 10 to 1
console.log("\n--- Q20: 10 to 1 ---");
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// ---------- Section F: Functions ----------

// Q21. Calculator Functions
function add(x, y) { return x + y; }
function subtract(x, y) { return x - y; }
function multiply(x, y) { return x * y; }
function divide(x, y) { return x / y; }

console.log("\n--- Q21: Calculator ---");
console.log("Add:", add(10, 5));
console.log("Subtract:", subtract(10, 5));
console.log("Multiply:", multiply(10, 5));
console.log("Divide:", divide(10, 5));

// Q22. Voting Eligibility
function checkVoting(age) {
  if (age >= 18) return "Eligible to Vote";
  else return "Not Eligible to Vote";
}
console.log("\n--- Q22: Voting ---");
console.log("Age 20:", checkVoting(20));
console.log("Age 16:", checkVoting(16));

// Q23. Discount Function (10% off)
function applyDiscount(bill) {
  let discount = (bill * 10) / 100;
  return bill - discount;
}
console.log("\n--- Q23: 10% Discount ---");
console.log("Bill 10000 -> Final:", applyDiscount(10000));
console.log("Bill 5000 -> Final:", applyDiscount(5000));