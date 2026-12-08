// Error Handling and Debugging in JavaScript - Assignment Solutions

// Section 1: What is an Error?

/*
1.1 Output:
Start
Uncaught ReferenceError: studentName is not defined

"Start" gets printed first, then JS hits studentName which hasn't been declared anywhere, so it crashes right there and never reaches "End".
*/

/*
1.2
An error in JavaScript is basically anything that stops your code from running properly or makes it behave in a way you didn't intend.
Learning how to spot and fix them is super important because bugs happen all the time when coding. If you can't debug your own code, even a small typo can break the whole app and leave you stuck for hours.
*/

/*
1.3
console.log("Application started");
console.log(score);
console.log("Application ended");

Output:
Application started
Uncaught ReferenceError: score is not defined
    at script.js:2:13
*/

/*
1.4
// Wrong spelling version:
let myName = "Bhavya";
console.log(myname); // throws ReferenceError: myname is not defined

// Fixed version:
let myName = "Bhavya";
console.log(myName); // prints Bhavya
*/

/*
1.5
// Calling non-existent function:
displayResult();

// Error message:
// Uncaught ReferenceError: displayResult is not defined
//     at script.js:1:1

// Fixed version:
function displayResult() {
  console.log("Result displayed successfully");
}
displayResult();
*/


// Section 2: Types of Errors

/*
2.1 Output:
20
Because division happens before addition in JS, it calculates 20 / 2 = 10 first and then adds 10. It should be (a + b) / 2 to get 15.
*/

/*
2.2
Syntax Error: Happens when you break JavaScript's grammar rules, like forgetting a closing bracket or quote. The code won't even start running.
Example: console.log("Hello";

Runtime Error: Happens while the code is actually executing, like trying to use a variable that doesn't exist.
Example: console.log(userAge);

Logical Error: The code runs fine without any red errors in the console, but gives the wrong answer because your logic is off.
Example: let total = price - discountPercent; // subtracting percentage directly instead of calculating it first
*/

/*
2.3
// Syntax Error program:
if (true {
  console.log("Hi");
}
// Error: Uncaught SyntaxError: Unexpected token '{'

// ReferenceError program:
console.log(marks);
// Error: Uncaught ReferenceError: marks is not defined
*/

/*
2.4
// TypeError using null:
let student = null;
console.log(student.name);
// Error: Uncaught TypeError: Cannot read properties of null (reading 'name')

// RangeError using .toFixed():
let num = 10.5;
console.log(num.toFixed(150));
// Error: Uncaught RangeError: toFixed() digits argument must be between 0 and 100
*/

/*
2.5
// Wrong loop (skips 10 because i starts at 1):
let arr = [10, 20, 30, 40];
for (let i = 1; i < arr.length; i++) {
  console.log(arr[i]);
}
// Wrong output: 20, 30, 40

// Fixed loop (i starts at 0):
let arr = [10, 20, 30, 40];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
// Correct output: 10, 20, 30, 40
*/


// Section 3: Reading Error Messages

/*
3.1
Error type: ReferenceError
Problem: discount is not defined (variable wasn't declared)
Line number: 9 (in script.js)
*/

/*
3.2
Reading the full error message tells you exactly what broke and where, so you don't waste time guessing.
The three main things it gives you are:
1. The type of error (like ReferenceError or TypeError)
2. A short description of what went wrong
3. The exact file name and line number where it happened
*/

/*
3.3
let amount = 500;
console.log(gst);

// Full error message:
// Uncaught ReferenceError: gst is not defined
//     at script.js:2:13
//
// Error type: ReferenceError
// Description: gst is not defined
// Location: script.js at line 2, column 13
*/

/*
3.4
let user = null;
console.log(user.email);

// Full error message:
// Uncaught TypeError: Cannot read properties of null (reading 'email')
//     at script.js:2:18
//
// Breakdown:
// "Uncaught" means we didn't handle it with a try...catch block.
// "TypeError" means we tried doing something invalid with a value's data type.
// "Cannot read properties of null (reading 'email')" tells us user is null, so we can't access .email on it.
// "at script.js:2:18" shows the exact file, line, and character position.
*/

/*
3.5
// Broken version:
const limit = 10;
limit = 20;

// Error message:
// Uncaught TypeError: Assignment to constant variable.
//     at script.js:2:7

// Corrected version:
let limit = 10;
limit = 20;
console.log(limit);
*/


// Section 4: try...catch (Basic)

/*
4.1 Output:
Something went wrong
Program continues
*/

/*
4.2
try...catch lets you handle runtime errors gracefully so your whole script doesn't crash when something goes wrong.
As soon as an error happens inside the try block, JavaScript skips whatever lines are left in try and jumps straight into the catch block.
*/

/*
4.3
try {
  console.log(username);
} catch (error) {
  console.log("Username is not defined");
}
*/

/*
4.4
let city = null;

try {
  console.log(city.toUpperCase());
} catch (error) {
  console.log(error.message);
}
*/

/*
4.5
try {
  let value = parseInt("Hello");
  if (isNaN(value)) {
    throw new Error("Please enter a valid number");
  }
  console.log(value);
} catch (error) {
  console.log(error.message);
}

console.log("Program continues after the error");
*/


// Section 5: try...catch...finally

/*
5.1 Output:
Finally runs
From try
*/

/*
5.2
We use finally for cleanup code that needs to run no matter what, whether the try block worked or threw an error.
Even if there's a return statement inside try, finally still runs right before the function actually returns the value. And if an error gets re-thrown inside catch, finally will still execute before the error crashes the program or moves up to an outer catch.
*/

/*
5.3
function fetchUser() {
  try {
    return "User data";
  } finally {
    console.log("Cleanup done");
  }
}

console.log(fetchUser());

// Output order:
// Cleanup done
// User data
*/

/*
5.4
try {
  console.log("Trying risky code");
  throw new Error("Failed");
} catch (error) {
  console.log("Caught error, re-throwing now");
  throw error;
} finally {
  console.log("Finally block still executed");
}

// Output order:
// Trying risky code
// Caught error, re-throwing now
// Finally block still executed
// Uncaught Error: Failed
*/

/*
5.5
try {
  console.log("Task started");
  let x = unknownVar;
} catch (error) {
  console.log("Error caught:", error.message);
} finally {
  console.log("Task finished");
}
*/


// Section 6: throw – Creating Your Own Errors

/*
6.1 Output:
Caught: Invalid input
*/

/*
6.2
The throw keyword lets you create your own custom error and stop normal execution.
You should throw your own errors when JavaScript wouldn't treat something as a technical crash, but it violates your program's rules—like a user entering a negative age, dividing by zero, or getting NaN from a form input.
*/

/*
6.3
try {
  let marks = parseInt("ABC");
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
  console.log(marks);
} catch (error) {
  console.log(error);
}
*/

/*
6.4
function divide(a, b) {
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error);
}
*/

/*
6.5
function checkAge(age) {
  if (age < 0 || age > 120) {
    throw "Age must be between 0 and 120";
  }
  console.log("Valid age:", age);
}

try {
  checkAge(-5);
} catch (error) {
  console.log(error); // Age must be between 0 and 120
}

try {
  checkAge(150);
} catch (error) {
  console.log(error); // Age must be between 0 and 120
}
*/


// Section 7: The Error Object

/*
7.1 Output:
ReferenceError
x is not defined
*/

/*
7.2
The Error object holds details about what went wrong when an exception happens.
Its main properties are:
1. name: Tells you the type of error (like ReferenceError or TypeError).
2. message: Gives the actual description explaining why the error occurred.
3. stack: Shows the trace of function calls and line numbers leading up to the crash.
*/

/*
7.3
try {
  let item = null;
  console.log(item.price);
} catch (error) {
  console.log("Name:", error.name);
  console.log("Message:", error.message);
}
*/

/*
7.4
try {
  let num = 5.678;
  console.log(num.toFixed(200));
} catch (error) {
  console.log("Error Name:", error.name);
  console.log("Error Message:", error.message);
}
*/

/*
7.5
// ReferenceError
try {
  console.log(totalScore);
} catch (error) {
  console.log(error.name + ": " + error.message);
}

// TypeError
try {
  let num = 100;
  num.toLowerCase();
} catch (error) {
  console.log(error.name + ": " + error.message);
}
*/


// Section 8: Debugging Techniques

/*
8.1
"Total calculated" prints normally in white/black text.
"Value is missing" shows up highlighted in yellow with a warning icon.
"Calculation failed" shows up highlighted in red with an error icon and a stack trace.
*/

/*
8.2
console.log() is for normal output and checking variable values while coding.
console.warn() is for non-critical warnings, like when something isn't ideal or an optional value is missing, though the code can still keep running.
console.error() is for serious failures or inside catch blocks when something actually breaks.
The debugger statement acts like a manual pause button—when Chrome DevTools is open, JS freezes right on that line so you can check all your variables live.
*/

/*
8.3
let total = 0;
console.log("Start:", total);

total += 45;
console.log("After 45:", total);

total += 55;
console.log("After 55:", total);

total += 65;
console.log("Final total:", total);
*/

/*
8.4
function checkCart(itemName, price) {
  if (!itemName) {
    console.warn("Item name is missing, defaulting to Guest Item");
  }
  if (price <= 0) {
    console.error("Serious problem: Price cannot be zero or negative");
    return;
  }
  console.log("Item added:", itemName, price);
}

checkCart("", 0);
*/

/*
8.5
function addNumbers(a, b) {
  let sum = a + b;
  debugger;
  return sum;
}

addNumbers(15, 25);

// Steps in Chrome DevTools:
// 1. Open the HTML file running this script in Chrome.
// 2. Press F12 (or Ctrl + Shift + I / Cmd + Option + I) to open DevTools.
// 3. Refresh the page so the code runs while DevTools is open.
// 4. Chrome will automatically pause on the debugger; line in the Sources tab.
// 5. Hover over variables like a, b, or sum (or check the Scope panel on the right) to see their values.
// 6. Click the blue Resume button (or press F8) to let the code finish running.
*/


// Section 9: Common Beginner Mistakes

/*
9.1 Error:
Uncaught ReferenceError: username is not defined
JavaScript is case-sensitive, so userName and username are treated as completely different variables.
*/

/*
9.2
1. Wrong capitalization or spelling in variable names: JS is case-sensitive, so a tiny typo causes a ReferenceError.
2. Off-by-one errors in loops: Starting a loop at 1 instead of 0 skips the first array item, and using <= array.length goes past the end and gives undefined.
3. Missing brackets or parentheses: Forgetting to close an if-block or function causes a SyntaxError.
4. Using = instead of === in conditions: Single = assigns a value instead of comparing it, causing tricky logical bugs.
5. Trying to change a const variable: Reassigning a const throws a TypeError.
*/

/*
9.3
let firstName = "Aarav";
console.log(firstName);
*/

/*
9.4
// Wrong version:
let scores = [70, 80, 90];
for (let i = 1; i <= scores.length; i++) {
  console.log(scores[i]);
}

// Corrected version:
let scores = [70, 80, 90];
for (let i = 0; i < scores.length; i++) {
  console.log(scores[i]);
}
*/

/*
9.5
// Broken version (spelling mistake in mesage + missing closing curly brace):
let message = "Hello World";
if (message.length > 5) {
  console.log(mesage);

// Corrected version:
let message = "Hello World";
if (message.length > 5) {
  console.log(message);
}
*/


// Section 10: Debugging Strategy & Best Practices

/*
10.1
The very first thing to do is read the full error message in the console carefully—check the error type, description, and the line number before touching the code.
*/

/*
10.2
1. Reproduce the bug: Make sure you can reliably trigger the error so you know what causes it.
2. Read the error message and find the line: Check the console to pinpoint where the code is breaking.
3. Inspect variables and flow: Use console.log() or DevTools breakpoints to see what values variables actually hold at that point.
4. Fix the root cause: Change one thing at a time to solve the actual problem instead of guessing.
5. Re-test the code: Run the program again with normal and edge cases to make sure the fix works and didn't break anything else.
*/

/*
10.3
// Broken: console.log(totalMarks); -> ReferenceError because totalMarks wasn't declared yet.

// Corrected version:
let totalMarks = 420;
console.log(totalMarks);
*/

/*
10.4
function validateMarks(marks) {
  try {
    if (marks < 0 || marks > 100) {
      throw new Error("Marks must be between 0 and 100.");
    }
    console.log("Valid marks:", marks);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

validateMarks(110);
*/

/*
10.5
function checkApplicantAge(age) {
  try {
    if (age < 16 || age > 60) {
      throw new Error("Age must be between 16 and 60.");
    }
    console.log("Eligible age:", age);
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log("Process finished");
  }
}

checkApplicantAge(12);
*/
