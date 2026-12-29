// console.log('You are welcome')
// code structure
// alert('Hello world');
// alert('Hello world')

// [1,2].forEach(alert);


// Variables
// let message;
// message = 'Happy coding';
// console.log(message)
// alert(message)

// let name = 'Timilehin';
// let admin = 'Timilehin';
// alert(admin);


// Data Types
// alert(1/0) //Infinity

// let str = 'Hello';
// let str1 = 'Hello World';
// let str2 = `another embedded ${str}`
// alert(str2);
// let name = 'Timilehin';
// let greetings = `${str} ${name}`;
// alert(greetings);


// The prompt,alert,confirm
// prompt('Ho dear', 'tr')
// let age = prompt('How old are you', 100);
// alert(`You are ${age} year old`);
// confirm()//True or false

// // Number Conversion
// let apples = "2";
// let oranges = "3";

// alert( +apples + +oranges );

// Practice Exercise 1
// students record
// const students = [
//     { id: 1, name: "John", score: 75 },
//     { id: 2, name: "Mary", score: 90 },
//     { id: 3, name: "David", score: 45 },
//     { id: 4, name: "Sarah", score: 85 }
// ];
// let extractAllStudents = students.map(function(student){
//     return student.name;
// });
// console.log(extractAllStudents);
// let highestScores = students.filter(function(student){
//     return student.score >= 70;
// });
// console.log(highestScores);
// let findByID = students.find(function(student){
//     return student.id === 3;
// });
// console.log(findByID);
// let calculateAllScore = students.reduce(function(count, student){
//     return student.score + count;

// },0);
// console.log(calculateAllScore);

// function addNewStudents(students){
//     students.id = 5;
//     students.name = 'Michael';
//     students.score = 80;
// }
// addNewStudents(students);
// console.log(students);

// correction
// function addNewStudents(students){
//     const newStudent = {
//         id: 5,
//         name: 'Michael',
//         score: 80
//     }
//     return [...students, newStudent]
// }
// let updatedStudent = addNewStudents(students);
// console.log(updatedStudent);

// Practice Exercise 2
// const students = [
//     { id: 1, name: "John", score: 75 },
//     { id: 2, name: "Mary", score: 90 },
//     { id: 3, name: "David", score: 45 },
//     { id: 4, name: "Sarah", score: 85 }
// ];
// function addNewStudent(students){
//     const newStudent = {
//         id: 6,
//         name: 'Grace',
//         score: 95
//     }
//     return [...students, newStudent]
// }
// let updatedStudent = addNewStudent(students);
// console.log(updatedStudent);

// let studentScoreBelow70 = students.filter(function(student){
//     return student.score < 70;
// }).map(function(student){
//     return student.name;
// })
// console.log(studentScoreBelow70);


// diff use of map and filter
// const numbers = [1, 2, 3, 4, 5];
// const filtered = numbers.filter(function(number) {
//     return number > 3;
// });
// const mapped = numbers.map(function(number) {
//     return number * 2;
// });
// console.log(filtered);
// console.log(mapped);

// Destructuring
// const student = {
//     name: "John",
//     score: 85
// };

// const { name, age = 18 } = student;

// console.log(name);
// console.log(age);

// const student = {
//     name: "Mary",
//     score: 90,
//     address: {
//         city: "Lagos",
//         country: "Nigeria"
//     }
// };
// const {name, address: {city, country}} = student
// console.log(city)

// const student = {
//     name: "John",
//     age: 22,
//     score: 85,
//     department: "Computer Science"
// };

// const { name, ...otherDetails } = student;

// console.log(name);
// console.log(otherDetails);


// Practice Exercise 3
// const student = {
//     id: 101,
//     name: "Ethan",
//     age: 21,
//     department: "Computer Science",

//     contact: {
//         email: "ethan@example.com",
//         city: "Lagos"
//     },

//     scores: {
//         mathematics: 85,
//         programming: 95,
//         networking: 78
//     }
// };
// const { name: studentName, age, department, contact:{email, city}, scores:{...scoreDetails}} = student;
// console.log(name)
// console.log(studentName)
// console.log(age)
// console.log(department)
// console.log(email)
// console.log(city)
// console.log(scoreDetails)

// const {name, ...remainingDetails} = student;
// console.log(name);
// console.log(remainingDetails);

// practice exercise 4
// const students = [
//     {
//         id: 1,
//         name: "John",
//         score: 75
//     },
//     {
//         id: 2,
//         name: "Mary",
//         score: 90
//     },
//     {
//         id: 3,
//         name: "David",
//         score: 45
//     }
// ];
// function getStudentName(students){
//     const {id, name, score} = students;
//     return name;
// }
// let studentName = getStudentName(students[2]);
// console.log(studentName);

// function getStudentResult(students){
//     const {id, ...otherDetails} = students;
// return otherDetails; //better to use {name, score} if there are still more in the object
// }
// let studentResult = getStudentResult(students[1]);
// console.log(studentResult);

// const allStudentName = students.map(function({name}){
//     return name;
// });
// console.log(allStudentName);

// practice Exercise 5
// const student = {
//     name: "Ethan",
//     age: 21,
//     score: 85
// };
// let studentCopy = {...student};
// console.log(studentCopy)
// let updatedStudent = { ...studentCopy, score: 100};
// console.log(updatedStudent)
// let updateAge = {...studentCopy, age: 25};
// console.log(updateAge)

// console.log(updatedStudent, studentCopy,updateAge)

// example on ...Rest
// const student = {
//     name: "Ethan",
//     contact: {
//         city: "Lagos"
//     }
// };
// const studentCopy = { ...student };
// studentCopy.contact.city = "Abuja";
// console.log(student.contact.city);

//null coalising
// const student = {
//     name: "Ethan"
// };
// console.log(student.contact?.city);

// const department = student.department ?? "Not assigned";
// console.log(department);

// Practice Exercise 6
// const student = {
//     name: "Grace",
//     age: 22,
//     contact: {
//         email: "grace@example.com"
//     },
//     score: 0,
//     department: null
// };
// console.log(student?.city);
// console.log(student.contact?.phone);

// const city = student.city ?? "Not provided";
// const defaultScore = student.score ?? 50;
// console.log(defaultScore)
// console.log(city)

// understanding error
// const student = null;
// console.log(student.name);
// console.log("Program completed");

// Try, catch. finally
// try {
//     const student = null;
//     console.log(student.name);
// } catch (error) {
//     console.log(error.name);
//     console.log(error.message);
//     console.log("Something went wrong!");
// } finally {
//     console.log("Program finished");
// }
// console.log("Program completed");

// Throwing Error
// function checkStudentAge(age) {
//     if (age < 18) {
//         throw new Error("Student must be at least 18");
//     }
//     return "Student is eligible";
// }
// console.log(checkStudentAge(16));
// try {
//     console.log(checkStudentAge(16));

// } catch (error) {
//     console.log(error.message);
// }

// Practice Exercise 7
// const students = [
//     { id: 1, name: "John", age: 20 },
//     { id: 2, name: "Mary", age: 17 },
//     { id: 3, name: "David", age: 25 }
// ];
// try {
//     console.log(students[3].id);

// } catch (error) {
//     console.log(error.name);
//     console.log(error.message);
//     console.log("there is nothing like such")
// }
// function checkStudentAge(age){
//     if (age < 18){
//         throw new Error('Student is underage')
//     }
//     return "Student is eligible"
// }
// try {
//     console.log(checkStudentAge(17))
// } catch (error) {
//     console.log(error.message)
// }finally{
//     console.log('Age verification complete')
// }

// callback
// function greet(name) {
//     return `Hello, ${name}`;
// }
// function processUser(callback) {
//     const result = callback("Ethan");
//     console.log(result);
// }
// processUser(greet);

// function greet() {
//     console.log("Hello Eimmiit!");
// }
// function executeFunction(callback) {
//     callback();
// }
// executeFunction(greet);


// function calculate(a, b, callback) {
//     return callback(a, b);
// }
// const result = calculate(10, 5, (x, y) => x * y);
// console.log(result);

// practice exercise 8
// function sayHello(){
//     console.log('hello')
// }
// function executeCallback(saySomething){
//     saySomething();
// }
// executeCallback(sayHello)

// function addition(a, b){
//     console.log(a + b)
// }
// function subtraction(a, b){
//     console.log(a - b)
// }
// function multiplication(a, b){
//     console.log(a * b)
// }
// let division = function(a, b){
//     console.log(a / b)
// }
// let calculateSquare = (a, b) => console.log(a**b)
// function operate(a, b, callback){
//     callback(a, b);
// }
// operate(10, 20, addition);
// operate(50, 5, subtraction);
// operate(8, 7, multiplication);
// operate(10, 2, division);
// operate(10, 4, calculateSquare);

// Practice Exercise 9
// function addition(a, b){
//     return a + b
// }
//  function multiplication(a, b){
//     return a * b
// }
// const subtraction = (a, b)=>{
//     return a - b
// }
// function operate(a, b, callback) {
//    return callback(a, b)

// }
// const first = operate(10, 5, addition);
// const second = operate(10, 5, multiplication);
// const third = operate(10, 5, subtraction);

// console.log(first);
// console.log(second);
// console.log(third);

// Promise
// const myPromise = new Promise((resolve, reject) => {
//     let paymentSuccessful = true;
//     if (paymentSuccessful) {
//         resolve("Payment successful!");
//     } else {
//         reject("Payment failed!");
//     }
// });
// myPromise.then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log(error);
// });

// Practice Exercise 10
// const studentResult = new Promise((resolve, reject) => {
//     let score = 5;
//     if (score >= 50){
//         resolve("Student passed")
//     }else{
//         reject("student failed")
//     }
// })
// studentResult.then((scoreRemark) => {
//     console.log(scoreRemark)
// }).catch((error) => {
//     console.log(error)
// })


// const myPromise = new Promise((resolve, reject) => {
//     console.log("Checking student...");

//     resolve("Student verified!");

//     console.log("Verification process ended.");
// });

// myPromise.then((result) => {
//     console.log(result);
// });

// console.log("Other work...");

// Promise.resolve(10).then((number) => {
//     return number * 2;
// }).then((result) => {
//     return result + 5;
// }).then((finalResult) => {
//     console.log(finalResult);
// });

// asyn,.. await
// async function greet() {
//     return "Hello, Eimmiit!";
// }
// greet().then((message) => {
//     console.log(message);
// });


// function getStudent() {
//     return Promise.resolve("Ethan");
// }
// async function displayStudent() {
//     const student = await getStudent();
//     console.log(student);
// }
// displayStudent();

// async function firstTask() {
//     console.log("Task 1");
//     await Promise.resolve();
//     console.log("Task 2");
// }
// async function secondTask() {
//     console.log("Task 3");
//     await Promise.resolve();
//     console.log("Task 4");
// }
// firstTask();
// secondTask();
// console.log("Task 5");

// Practice Exercise 11
// async function checkPayment(){
//     try {
//         const unsuccessfulPayment = await Promise.reject("Payment Unsuccessful");
//         console.log("Payment successful")
//     } catch (error) {
//         console.log(error)
//     } finally {
//         console.log("Payments Verification complete")
//     }
// }
// checkPayment()

// Practice Exercise 12
// if,... else
// let hour = 19;
// if (hour >= 6 && hour < 12)
//     console.log('good morning')
// else if(hour >= 12 && hour <  18)
//     console.log('good afternoon')
// else
//     console.log('good evening')

// Loops
// for (let i = 0; i < 20; i++) {
//     console.log('Hello World', i);
//     if (i === 15)
//         console.log('we are here');
// }

// Template literal
// let name = 'John';
// let mailingList = 
// `Hi ${name},
// Thanks for joining the mailing list
// Regards
// Eimmiit,....`
// console.log(mailingList);

// Factory functions
// function createCircle(radius) {
//     let rad = {
//         radius,
//             draw(){
//             console.log(`draw ${radius} init`);
//         }
//     }
//     return rad;
// }
// let circle1 = createCircle(1);
// console.log(circle1)
// circle1.draw()
// let circle2 = createCircle(2);
// console.log(circle2)
// circle2.draw()

// constructor function
// function Circle(radius){
//     this.radius = radius;
//     this.draw = function(){
//         console.log(`draw ${this.radius} init`)
//     }
// }
// let circle1 = new Circle(2);
// circle1.draw()


// const foo = 1;
// let output = "Output: ";
// switch (foo) {
//   case 0:
//     output += "So ";
//   case 1:
//     output += "What ";
//     output += "Is ";
//   case 2:
//     output += "Your ";
//   case 3:
//     output += "Name";
//   case 4:
//     output += "?";
//     console.log(output);
//     break;
//   case 5:
//     output += "!";
//     console.log(output);
//     break;
//   default:
//     console.log("Please pick a number from 0 to 5!");
// }


