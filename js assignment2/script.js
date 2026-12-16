// Step 2: JavaScript Data Types - Har type ka 1 variable

let myName = "Atiq Ur Rahman"; // String
let myCity = "Peshawar"; // String
let myAge = 20; // Number
let myPrice = 500; // Number
let isLearning = true; // Boolean
let myHobby; // Undefined - value nahi di
let myMiddleName = null; // Null - khaali value

// Step 3: typeof se type check karo
console.log("myName:", myName, "Type:", typeof myName);
console.log("myCity:", myCity, "Type:", typeof myCity);
console.log("myAge:", myAge, "Type:", typeof myAge);
console.log("myPrice:", myPrice, "Type:", typeof myPrice);
console.log("isLearning:", isLearning, "Type:", typeof isLearning);
console.log("myHobby:", myHobby, "Type:", typeof myHobby);
console.log("myMiddleName:", myMiddleName, "Type:", typeof myMiddleName);

// Step 4 & 5: Type Conversion

// 1. String to Number
let ageString = "25";
let ageNumber = Number(ageString);
console.log("String to Number:", ageNumber, "Type:", typeof ageNumber);

// 2. Number to String
let priceNumber = 100;
let priceString = String(priceNumber);
console.log("Number to String:", priceString, "Type:", typeof priceString);

// 3. String to Boolean
let boolString = "true";
let boolValue = Boolean(boolString);
console.log("String to Boolean:", boolValue, "Type:", typeof boolValue);

// Step 6: Practice Task (Important)

// 1. "abc" ko Number me convert karo
let wrongNumber = Number("abc");
console.log("abc to Number:", wrongNumber, "Type:", typeof wrongNumber);
// Observation: "abc" number nahi hai, is liye result NaN aata hai.
// NaN ka matlab hai Not a Number.

// 2. 0 aur 1 ko Boolean me convert karo
console.log("0 to Boolean:", Boolean(0), "Type:", typeof Boolean(0));
console.log("1 to Boolean:", Boolean(1), "Type:", typeof Boolean(1));
// Observation: 0 ko Boolean me badlo to false aata hai.
// Observation: 1 ko Boolean me badlo to true aata hai.