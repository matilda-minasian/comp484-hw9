// ==========================
// Part 1: Date Display
// ==========================

// TODO:
// 1. Create a Date object
// 2. Get the current month, day, and year
// 3. Adjust month if needed (JavaScript months are 0-based)
// 4. Add leading zeros to month/day if needed
// 5. Create a string in the format: "Today is MM/DD/YYYY"
// 6. Display the result in the element with id="dateOutput"

const today = new Date();
const month = (today.getMonth() + 1); 
const monthFormatted = month < 10 ? '0' + month : month; 
const day = today.getDate();
const dayFormatted = day < 10 ? '0' + day : day;
const year = today.getFullYear();

document.getElementById("dateOutput").innerHTML = `Today is ${monthFormatted}/${dayFormatted}/${year}`;

// ==========================
// Part 2: Number Conversion
// ==========================

// TODO:
// 1. Create at least 4 separate variables:
//    - at least 2 numeric strings (example: "42")
//    - at least 1 decimal string (example: "19.75")
//    - at least 1 non-numeric string (example: "hello")

// TODO:
// 2. For EACH variable:
//
//    a. Convert the value using Number()
//    b. Check if it is NaN using Number.isNaN()
//    c. Check if it is an integer using Number.isInteger()

// TODO:
// 3. For EACH value, create a sentence showing:
//    - original value
//    - converted value
//    - whether it is NaN
//    - whether it is an integer
//
// Example format (you must create your own variables):
// "Original: '42' -> Converted: 42 -> isNaN: false -> isInteger: true"

// TODO:
// 4. Combine all your results into ONE string
//    (you can use + to join multiple strings)

// TODO:
// 5. Display the final result inside the element:
//    id="numberConversionOutput"


const numericString1 = "64";
const numericString2 = "30";
const decimalString = "20.01";
const nonNumericString = "barev"; //hello in Armenian

const convNumericString1 = Number(numericString1);
const convNumericString2 = Number(numericString2);
const convDecimalString = Number(decimalString);
const convNonNumericString = Number(nonNumericString);

const isNaN1 = Number.isNaN(convNumericString1);
const isNaN2 = Number.isNaN(convNumericString2);
const isNaN3 = Number.isNaN(convDecimalString);
const isNaN4 = Number.isNaN(convNonNumericString);

const isInt1 = Number.isInteger(convNumericString1);
const isInt2 = Number.isInteger(convNumericString2);
const isInt3 = Number.isInteger(convDecimalString);
const isInt4 = Number.isInteger(convNonNumericString);

const finalResult = 
`Original: '${numericString1}' ->  Converted: ${convNumericString1} ->  isNaN: ${isNaN1}  -> isInteger: ${isInt1}<br>` 
+`Original: '${numericString2}' ->  Converted: ${convNumericString2} ->  isNaN: ${isNaN2}  -> isInteger: ${isInt2}<br>`
+`Original: '${decimalString}' ->  Converted: ${convDecimalString} ->  isNaN: ${isNaN3}  -> isInteger: ${isInt3}<br>` 
+`Original: '${nonNumericString}' ->  Converted: ${convNonNumericString}  ->  isNaN: ${isNaN4} -> isInteger: ${isInt4}<br>`;

document.getElementById("numberConversionOutput").innerHTML = finalResult;


// ==========================
// Part 3: Math & Formatting
// ==========================

// TODO:
// 1. Create at least 2-3 numeric variables
//
// 2. Perform calculations:
//    - at least one addition
//    - at least one other operation (subtract, multiply, or divide)
//
// 3. Use at least ONE of the following:
//    - toFixed()
//    - toLocaleString()
//    - Number.parseInt()
//    - Number.parseFloat()
//
// 4. Build a string showing your results
//
// 5. Display the results inside the element with id="mathOutput"
const grade1 = 85;
const grade2 = 90;
const grade3 = 78;

const total = grade1 + grade2 + grade3;
const average = total / 3;
const averageFormatted = average.toFixed(2); // toFixed() used to format the average to 2 decimal places

// first if/else statement to determine pass or fail based on average
let passOrFail;
if(average >= 70) {
    passOrFail = "Passed";
} else {
    passOrFail = "Failed";
}

// second if/else statement to determine letter grade based on average
let grade;
if(average >= 90) {
    grade = "A";
} 
else if(average >= 80) {
    grade = "B";
} 
else if(average >= 70) {
    grade = "C";
} 
else if(average >= 60) {
    grade = "D";
} 
else {
    grade = "F";
}
const mathResult = 
`Grades: ${grade1}, ${grade2}, ${grade3} <br> Total: ${total} <br> Average: ${averageFormatted}`+
`<br> Result: ${passOrFail}` 
+`<br> Grade: ${grade}`;
document.getElementById("mathOutput").innerHTML = mathResult;


// ==========================
// Part 4: Conditionals
// ==========================

// TODO:
// 1. Write at least TWO if/else statements
//
// Ideas:
// - check if a value is NaN
// - check if a number is an integer
// - check if a result is greater than a certain value
//
// 2. Display a message on the page based on the condition
//    (append it to an existing section or create a new message)

// done in Part 3


//Extra Credit

const var1 = "123";
const var2 = 123;
const var3 = 12.9;
const var4 = true;
const var5 = {name: "Matilda", age: 25};

result = 
`Original: '${var1}' ->  Type: ${typeof var1}<br>` +
`Original: ${var2} ->  Type: ${typeof var2}<br>` +
`Original: ${var3} ->  Type: ${typeof var3}<br>` +
`Original: ${var4} ->  Type: ${typeof var4}<br>` +
`Original: ${JSON.stringify(var5)} ->  Type: ${typeof var5}<br>`;

document.getElementById("extraCreditOutput").innerHTML = result;