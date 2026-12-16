// Step 3: Hello World Message
alert("Hello World");
console.log("Hello World");

// Step 4: Variables - var, let, const
var studentName = "Atiq Ur Rahman"; // var se naam
let courseName = "JavaScript"; // let se course
const instituteName = "Web Development Institute"; // const se institute
let batchNumber = 1;

// Step 5: Saare variables console me dikhao
console.log("Student Name: " + studentName);
console.log("Course Name: " + courseName);
console.log("Institute Name: " + instituteName);
console.log("Batch Number: " + batchNumber);

// Webpage par ek variable dikhao
document.write("<br>Student Name: " + studentName);
document.write("<br>Course Name: " + courseName);

// Step 6: let ki value change karo - ye ho jayega
courseName = "JavaScript Advance";
console.log("Updated Course Name: " + courseName);

// const ki value change karne ki koshish - ye ERROR dega
// Neeche wali line ko uncomment kar ke dekho, console me error aayega
// instituteName = "New Institute";
// console.log(instituteName);