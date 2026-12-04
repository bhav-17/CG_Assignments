// ============================================================
// ASSIGNMENT – OBJECTS AS REFERENCE TYPES IN JAVASCRIPT
// ============================================================


// ============================================================
// SECTION 1: PRIMITIVE TYPES VS REFERENCE TYPES
// ============================================================


// ------------------------------------------------------------
// 1. Predict the output and explain.
// ------------------------------------------------------------

// Code:
// var x = 50;
// var y = x;
// y = 100;
// console.log(x);
// console.log(y);

// Output:
// 50
// 100

// Explanation:
// Primitive values are copied independently when assigned to
// another variable, so changing y does not affect x.


// ------------------------------------------------------------
// 2. Explain the difference between primitive and object storage.
// ------------------------------------------------------------

// Primitive values such as numbers, strings, and booleans are
// assigned and copied by value.

// When one primitive variable is assigned to another, the
// second variable receives its own copy of the value.

// Changing the second variable does not affect the first.

// Objects are accessed through references. When an object is
// assigned to another variable, the reference to that object
// is copied rather than creating a new object.

// Both variables can access and modify the same object.


// ------------------------------------------------------------
// 3. Complete the code so changing b does not affect a.
// ------------------------------------------------------------

// var a = "Hello";
// var b = a;
//
// b = "World";
//
// console.log(a); // Hello
// console.log(b); // World

// Explanation:
// Strings are primitive values, so b receives an independent
// copy of the value stored in a.


// ------------------------------------------------------------
// 4. Demonstrate independent modification of a primitive.
// ------------------------------------------------------------

// var first = 25;
// var second = first;
//
// second = 75;
//
// console.log(first);  // 25
// console.log(second); // 75

// Difference between storing a value and a reference:
//
// A value copy creates an independent copy of a primitive value.
// A reference copy allows multiple variables to access the
// same object in memory.


// ============================================================
// SECTION 2: OBJECTS ARE STORED BY REFERENCE
// ============================================================


// ------------------------------------------------------------
// 1. Predict the output.
// ------------------------------------------------------------

// var student1 = { name: "Arvind", age: 18 };
// var student2 = student1;
//
// student2.name = "Chetan";
//
// console.log(student1.name); // Chetan
// console.log(student2.name); // Chetan

// Explanation:
// Both variables refer to the same object, so changing its
// name through student2 is visible through student1.


// ------------------------------------------------------------
// 2. Explain object assignment in memory.
// ------------------------------------------------------------

// When an object is created, JavaScript creates an object
// that can be accessed through a reference.

// When we write:
// var student2 = student1;
//
// JavaScript copies the reference stored in student1.

// Both variables now refer to the same object.

// No new object is created by this assignment.
// Changes made through either reference affect the same object.


// ------------------------------------------------------------
// 3. Create two more references and change course.
// ------------------------------------------------------------

// var profile = {
//     name: "Vikram",
//     age: 19,
//     course: "CSE"
// };
//
// var profile2 = profile;
// var profile3 = profile;
//
// profile3.course = "IT";
//
// console.log(profile);

// Output:
// { name: "Vikram", age: 19, course: "IT" }


// ------------------------------------------------------------
// 4. Create three references and modify different properties.
// ------------------------------------------------------------

// var employee = {
//     name: "Rahul",
//     age: 22,
//     department: "IT"
// };
//
// var employee2 = employee;
// var employee3 = employee;
//
// employee2.name = "Aman";
// employee3.age = 25;
// employee.department = "Development";
//
// console.log(employee);
//
// Output:
// {
//     name: "Aman",
//     age: 25,
//     department: "Development"
// }


// ============================================================
// SECTION 3: CHANGES AFFECT THE SAME OBJECT
// ============================================================


// ------------------------------------------------------------
// 1. Predict the output and explain.
// ------------------------------------------------------------

// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
//
// s2.marks = 90;
// s1.name = "Arvind Patel";
//
// console.log(s1);
// console.log(s2);

// Output:
// { name: "Arvind Patel", marks: 90 }
// { name: "Arvind Patel", marks: 90 }

// Explanation:
// Both variables reference the same object, so all property
// changes are visible through both variables.


// ------------------------------------------------------------
// 2. Why does changing one reference affect another?
// ------------------------------------------------------------

// Both variables point to the same object in memory.

// Changing a property through one reference modifies the
// shared object itself, not a separate copy.

// This means only one object exists in memory, even though
// multiple variables can refer to it.


// ------------------------------------------------------------
// 3. Update name and marks using different variables.
// ------------------------------------------------------------

// var student = { name: "Chirag", marks: 85 };
// var display = student;
//
// student.name = "Chirag Patel";
// display.marks = 95;
//
// console.log(student);
//
// Output:
// { name: "Chirag Patel", marks: 95 }


// ------------------------------------------------------------
// 4. Change a property, then reassign a new object.
// ------------------------------------------------------------

// var first = {
//     name: "Ravi",
//     marks: 80
// };
//
// var second = first;
//
// second.marks = 90;
//
// second = {
//     name: "Aman",
//     marks: 95
// };
//
// console.log(first);
// console.log(second);

// Output:
// { name: "Ravi", marks: 90 }
// { name: "Aman", marks: 95 }

// Explanation:
// The change to second.marks affected the original object
// because both variables initially referred to the same object.
//
// Reassigning second to a new object changed its reference.
// The original object was not affected by the reassignment.
//
// The original object remains accessible through first.


// ============================================================
// SECTION 4: ARRAYS WORK THE SAME WAY
// ============================================================


// ------------------------------------------------------------
// 1. Predict the output.
// ------------------------------------------------------------

// var arr1 = [10, 20, 30];
// var arr2 = arr1;
//
// arr2.push(40);
// arr1[0] = 100;
//
// console.log(arr1);
// console.log(arr2);

// Output:
// [100, 20, 30, 40]
// [100, 20, 30, 40]

// Explanation:
// Both variables refer to the same array, so changes made
// through either variable affect the same array.


// ------------------------------------------------------------
// 2. Explain array assignment.
// ------------------------------------------------------------

// Arrays are reference types in JavaScript.

// When we write:
// var b = a;
//
// JavaScript copies the reference to the array, not the
// array itself.

// Both variables now refer to the same array in memory.

// Changing an element or adding an element through either
// variable affects the shared array.


// ------------------------------------------------------------
// 3. Create a second reference and modify the array.
// ------------------------------------------------------------

// var numbers = [5, 10, 15];
// var numbers2 = numbers;
//
// numbers2[0] = 50;
// numbers2.push(20);
//
// console.log(numbers);
//
// Output:
// [50, 10, 15, 20]


// ------------------------------------------------------------
// 4. Modify the same array through two variables.
// ------------------------------------------------------------

// var first = [1, 2, 3];
// var second = first;
//
// first[1] = 20;
// second.push(4);
//
// console.log(first);
//
// Output:
// [1, 20, 3, 4]

// Explanation:
// Both variables refer to the same array, so the index
// modification and the added element are present in the
// final array.


// ============================================================
// SECTION 5: HOW TO MAKE AN INDEPENDENT COPY
// ============================================================


// ------------------------------------------------------------
// 1. Predict the output and explain.
// ------------------------------------------------------------

// var s1 = { name: "Harsh", marks: 88 };
// var s2 = {};
//
// s2.name = s1.name;
// s2.marks = s1.marks;
//
// s2.marks = 95;
//
// console.log(s1.marks);
// console.log(s2.marks);

// Output:
// 88
// 95

// Explanation:
// The properties are copied individually into a different
// object, so modifying s2.marks does not affect s1.marks.


// ------------------------------------------------------------
// 2. Reference copy vs manual independent copy.
// ------------------------------------------------------------

// Reference copy:
//
// var copy = original;
//
// Both variables refer to the same object.
// Changes through either variable affect the same object.
//
// Manual independent copy:
//
// var copy = {
//     name: original.name,
//     marks: original.marks
// };
//
// A new object is created with its own properties.
// Changing the copied object's properties does not affect
// the original object's properties.

// Note:
// Manual copying like this creates a shallow copy.
// If a property contains another object or array, that
// nested value is still shared unless it is copied too.


// ------------------------------------------------------------
// 3. Demonstrate reference copy and manual independent copy.
// ------------------------------------------------------------

// var original = {
//     name: "Riya",
//     marks: 92
// };
//
// Reference copy:
//
// var referenceCopy = original;
//
// referenceCopy.marks = 95;
//
// console.log(original.marks); // 95
//
// Manual independent copy:
//
// var manualCopy = {
//     name: original.name,
//     marks: original.marks
// };
//
// manualCopy.marks = 100;
//
// console.log(original.marks);  // 95
// console.log(manualCopy.marks); // 100
//
// Explanation:
// Changing referenceCopy.marks also changes original.marks
// because both variables refer to the same object.
//
// manualCopy is a separate object, so changing its marks
// does not affect original.


// ------------------------------------------------------------
// 4. Function that returns a manual copy of an object.
// ------------------------------------------------------------

// function copyStudent(student) {
//     return {
//         name: student.name,
//         marks: student.marks
//     };
// }
//
// var student = {
//     name: "Aarav",
//     marks: 85
// };
//
// var copiedStudent = copyStudent(student);
//
// copiedStudent.marks = 95;
//
// console.log(student);
// console.log(copiedStudent);
//
// Output:
// { name: "Aarav", marks: 85 }
// { name: "Aarav", marks: 95 }

// Explanation:
// The function creates and returns a new object.
// Changing the returned object's marks does not affect
// the original student object.


// ============================================================
// SECTION 6: COMMON MISTAKES
// ============================================================


// ------------------------------------------------------------
// 1. Debug the code and find the actual output.
// ------------------------------------------------------------

// var obj1 = { score: 50 };
// var obj2 = obj1;
//
// obj2.score = 80;
//
// console.log(obj1.score);
//
// Actual output:
// 80

// Common mistake:
// Assuming that assigning an object to another variable
// automatically creates an independent copy.
//
// Explanation:
// obj1 and obj2 refer to the same object.
// Therefore, changing obj2.score also changes obj1.score.


// ------------------------------------------------------------
// 2. Four common mistakes related to object and array
//    references.
// ------------------------------------------------------------

// Mistake 1: Assuming object assignment creates a new object.
//
// Assumption:
// var obj2 = obj1 creates an independent copy.
//
// Actual behavior:
// Both variables refer to the same object.
// Changes through either variable affect the shared object.
//
//
// Mistake 2: Assuming array assignment creates a new array.
//
// Assumption:
// var arr2 = arr1 creates a separate array.
//
// Actual behavior:
// Both variables refer to the same array.
// Changes through either variable affect the shared array.
//
//
// Mistake 3: Assuming reassigning a reference changes
// the original object.
//
// Assumption:
// Assigning a new object to a reference variable also
// changes the object stored in the original variable.
//
// Actual behavior:
// Reassignment changes only that variable's reference.
// Other variables still refer to the original object.
//
//
// Mistake 4: Assuming passing an object to a function
// creates an independent copy.
//
// Assumption:
// Changes made to an object parameter inside a function
// cannot affect the original object.
//
// Actual behavior:
// The function receives a copy of the reference.
// It can modify the same object, so changes are visible
// outside the function.
// Reassigning the parameter does not change the caller's
// variable.


// ------------------------------------------------------------
// 3. Demonstrate the common mistake and correct copying.
// ------------------------------------------------------------

// var list1 = [1, 2, 3];
//
// Common mistake:
//
// var list2 = list1;
//
// list2.push(4);
//
// console.log(list1); // [1, 2, 3, 4]
// console.log(list2); // [1, 2, 3, 4]
//
// Explanation:
// Both variables refer to the same array.
//
// Correct independent copy:
//
// var list3 = [];
//
// for (var i = 0; i < list1.length; i++) {
//     list3[i] = list1[i];
// }
//
// list3.push(5);
//
// console.log(list1); // [1, 2, 3, 4]
// console.log(list3); // [1, 2, 3, 4, 5]
//
// Explanation:
// The loop copies each element into a new array.
// list1 and list3 now refer to separate arrays.
// Modifying list3 does not affect list1.


// ------------------------------------------------------------
// 4. Function that modifies an object property.
// ------------------------------------------------------------

// function updateStudent(student) {
//     student.marks = 100;
// }
//
// var student = {
//     name: "Karan",
//     marks: 75
// };
//
// updateStudent(student);
//
// console.log(student);
//
// Output:
// { name: "Karan", marks: 100 }
//
// Explanation:
// The function receives a copy of the reference to the
// original student object.
//
// Both the parameter and the original variable refer to
// the same object.
//
// Therefore, modifying student.marks inside the function
// changes the original object.
//
// The function does not need to return the object for the
// change to be visible outside the function.
