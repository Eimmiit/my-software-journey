// working Exercise 1
// const students = [
//   {
//     id: 1,
//     name: "David",
//     department: "Computer Science",
//     score: 85
//   },
//   {
//     id: 2,
//     name: "Sarah",
//     department: "Mathematics",
//     score: 72
//   },
//   {
//     id: 3,
//     name: "John",
//     department: "Computer Science",
//     score: 45
//   },
//   {
//     id: 4,
//     name: "Mary",
//     department: "Physics",
//     score: 91
//   }
// ];

// Pratice Exercise 1,...
// let studentsName = students.map(function(student){
//     return student.name;
// })
// console.log(studentsName);

// let findComputerStudents = students.filter(function(student){
//     return student.department === 'Computer Science';
// }).map(function(student){
//     return student.name;
// })
// console.log(findComputerStudents);

// let sarahRecords = students.find(function(student){
//     return student.name === 'Sarah';
// })
// console.log(sarahRecords);

// let accumulatedScore = students.reduce(function(startinVal, student){
//     return student.score + startinVal
// }, 0);

// let getAverage = accumulatedScore / students.length;
// console.log(accumulatedScore, getAverage);


// let passedStudents = students.filter(function(student){
//     return student.score >= 50;
// })
// let nameOfPassedStudents = passedStudents.map(function(student){
//     return student.name;
// })
// let passedStudentAccumulated =  passedStudents.reduce(function(startingValue, { score}){
//     return score + startingValue;
// }, 0)

// let passedStudentAverage = passedStudentAccumulated / passedStudents.length;


// my answer
// function checkAverage(){
//     let passedStudentAverage = passedStudentAccumulated / passedStudents.length;
//     if (Number.isNaN(passedStudentAverage)){
//         return 'No student passed'
//     }
//     return passedStudentAverage;
// }
// let getAllAverage = checkAverage()
// console.log(getAllAverage)

// Tutor answer
// function checkAverage() {
//     if (passedStudents.length === 0) {
//         return "No student passed";
//     }
//     let passedStudentAverage =
//         passedStudentAccumulated / passedStudents.length;
//     return passedStudentAverage;
// }


// my answer
// let studentWithHighestScore = students.reduce(function(startingVal, { score }){
//     if (startingVal < score){
//         startingVal = score;
//     }
//     return startingVal;
// }, 0)


// Tutor Answer
// let studentWithHighestScore = students.reduce(function(highest, student) {
//     if (student.score > highest.score) {
//         return student;
//     }
//     return highest;
// }, students[0]);
// console.log(studentWithHighestScore);

// console.log(passedStudents)
// console.log(nameOfPassedStudents)
// console.log(passedStudentAccumulated)
// console.log(passedStudentAverage)
// console.log(studentWithHighestScore)


// Practice Exercise 2,...
// let highestScoringStudent = students.reduce(function(highest, student){
//     if (highest.score < student.score){
//         return student
//     }
//     return highest;
// }, students[0]);
// console.log(highestScoringStudent)

// let lowestScoringStudent = students.reduce(function(lowest, student){
//     if (lowest.score > student.score){
//         lowest = student;
//     }
//     return lowest;
// }, students[0]);
// console.log(lowestScoringStudent)

// let passedStudents = students.filter(function(student){
//     return student.score >= 50;
// })
// console.log(passedStudents)

// let failedStudents = students.filter(function(student){
//     return student.score < 50;
// })
// console.log(failedStudents);

// let getTotalScore = students.reduce(function(count, student){
//     return count + student.score;
// }, 0);
// let overallAverage = getTotalScore / students.length
// console.log(overallAverage)

// function studentAnalytics(){
//    return ` 
//    ===== Students Analytics =====
//    Total Student: ${students.length}

//    Highest Scoring Student: ${highestScoringStudent.name}
//    Highest Score: ${highestScoringStudent.score}

//    Lowest Scoring Student: ${lowestScoringStudent.name}
//    Lowest Score: ${lowestScoringStudent.score}

//    Passed: ${passedStudents.length}
//    Passed: ${failedStudents.length}

//    Overall Average: ${overallAverage}
//    `    
// }
// console.log(studentAnalytics());


// Practice Exercise 3,...
// function getHighestStudent(students) {

// if (students.length === 0) {
//   return null;
// }
// let highestScoringStudent = students.reduce(function (highest, student) {
//   if (highest.score < student.score) {
//     return student
//   }
//   return highest;
// }, students[0]);
// return highestScoringStudent
// }
// function getLowestStudent(students) {
//   let lowestScoringStudent = students.reduce(function (lowest, student) {
//     if (lowest.score > student.score) {
//       lowest = student;
//     }
//     return lowest;
//   }, students[0]);
//   return lowestScoringStudent
// }
// function studentAnalytics(students) {
// return ` 
//  ===== Students Analytics =====
//  Total Student: ${students.length}

//  Highest Scoring Student: ${getHighestStudent(students).name}


//  Lowest Scoring Student: ${getLowestStudent(students).name}
//  Lowest Score: ${getLowestStudent(students).score}   
//  `

// Highest Score: ${highestScoringStudent.score}
//   Passed: ${passedStudents.length}
//  Passed: ${failedStudents.length}

//  Overall Average: ${overallAverage}
// }



// console.log(getHighestStudent(students))
// console.log(getLowestStudent(students))
// console.log(studentAnalytics(students))


// Practice Exercise 4,... continuation
// function getHighestStudent(students) {
//   if (students.length === 0) {
//     return null;
//   }

//   let highestScoringStudent = students.reduce(function (highest, student) {
//     if (highest.score < student.score) {
//       return student
//     }
//     return highest;
//   }, students[0]);
//   return highestScoringStudent;
// }
// console.log(getHighestStudent(students));

// function getLowestStudent(students) {
//   if (students.length === 0) {
//     return null;
//   }
//   let lowestScoringStudent = students.reduce(function (lowest, student) {
//     if (lowest.score > student.score) {
//       lowest = student;
//     }
//     return lowest;
//   }, students[0]);
//   return lowestScoringStudent
// }
// console.log(getLowestStudent(students))

// function getPassedStudents(students) {
//   let passedStudents = students.filter(function (student) {
//     return student.score >= 50;
//   }).map(function (student) {
//     return student.name;
//   })
//   return passedStudents;
// }
// console.log(getPassedStudents(students))

// function getFailedStudents(students) {
//   let failedStudents = students.filter(function (student) {
//     return student.score < 50;
//   }).map(function (student) {
//     return student.name;
//   });
//   return failedStudents;
// };
// console.log(getFailedStudents(students));

// function getAverageScore(students) {
//   if (students.length === 0) {
//     return null;
//   }
//   let getTotalScore = students.reduce(function (startingVal, student) {
//     return startingVal + student.score;
//   }, 0);
//   let overallAverage = getTotalScore / students.length
//   return overallAverage;
// }
// console.log(getAverageScore(students));

// function studentAnalytics(students) {
//   if (students.length === 0) {
//     return 'no student available';
//   }
//   return ` 
//    ===== Students Analytics =====
//    Total Student: ${students.length}

//    Highest Scoring Student: ${getHighestStudent(students).name}
//    Highest Score: ${getHighestStudent(students).score}

//    Lowest Scoring Student: ${getLowestStudent(students).name}
//    Lowest Score: ${getLowestStudent(students).score}

//    Passed: ${getPassedStudents(students).length}
//    Failed: ${getFailedStudents(students).length}

//    Overall Average: ${getAverageScore(students).toFixed(2)}
//    `
// }
// console.log(studentAnalytics(students))

// console.log(studentAnalytics([]))
// console.log(studentAnalytics([
//   { name: "David", score: 40 },
//   { name: "Sarah", score: 30 }
// ]));


// working Exercise 2
// const employees = [
//     {
//         id: 1,
//         name: "David",
//         department: "Engineering",
//         salary: 250000,
//         bonus: 30000
//     },
//     {
//         id: 2,
//         name: "Sarah",
//         department: "Marketing",
//         salary: 180000,
//         bonus: 20000
//     },
//     {
//         id: 3,
//         name: "John",
//         department: "Engineering",
//         salary: 220000,
//         bonus: 25000
//     },
//     {
//         id: 4,
//         name: "Mary",
//         department: "HR",
//         salary: 200000,
//         bonus: 15000
//     }
// ];

// function getEmployeeDetails(employee) {

//     let anEmployeeDetails = employees.find(function (anEmployee) {
//         return anEmployee.name === employee;
//     })

//     if (!anEmployeeDetails) {
//         return null;
//     }
//     return anEmployeeDetails;
// }
// console.log(getEmployeeDetails('D\vid'))

// function getGrossSalary(employee) {
// let employeeDetails = ''
// for (let i = 0; i < employees.length; i++) {
//     if (employees[i].name === employee) {
//         employeeDetails = employees[i]
//     }
// else{
//     return `Can't find the ${employee} details`
// }
// }
// let employeeDetails = getEmployeeDetails(employee)
// if (!employeeDetails) {
//     return null
// }
// return employeeDetails.salary + employeeDetails.bonus
// return employeeDetails.salary + employeeDetails.bonus;
// }
// console.log(getGrossSalary('David'));

// function getNetSalary(employee) {
//     if (!getGrossSalary(employee)) {
//         return null
//     } else {
//         let netSalary = getGrossSalary(employee) - 5000;
//         return netSalary;
//     }
// }
// console.log(getNetSalary('David'))

// function getEmployeeSalary(employee) {
//     return `
//         Employee: ${employee}
//         Department: ${getEmployeeDetails(employee).department}

//         Basic Salary: ${getEmployeeDetails(employee).salary}
//         Bonus: ${getEmployeeDetails(employee).bonus}
//         Gross Salary: ${getGrossSalary(employee)}
//         Deduction: ₦5,000

//         Net Salary: ${getNetSalary(employee)}
//     `
// }
// console.log(getEmployeeSalary('David'))

//  Working Exercise 3
// const products = [
//     {
//         id: 1,
//         name: "Laptop",
//         category: "Electronics",
//         price: 750000,
//         quantity: 5
//     },
//     {
//         id: 2,
//         name: "Mouse",
//         category: "Accessories",
//         price: 12000,
//         quantity: 20
//     },
//     {
//         id: 3,
//         name: "Keyboard",
//         category: "Accessories",
//         price: 25000,
//         quantity: 0
//     },
//     {
//         id: 4,
//         name: "Monitor",
//         category: "Electronics",
//         price: 180000,
//         quantity: 8
//     },
//     {
//         id: 5,
//         name: "USB Cable",
//         category: "Accessories",
//         price: 5000,
//         quantity: 2
//     }
// ];

// find a product by name
// function getProduct(productName) {
//     let gottenProduct = products.find(function (product) {
//         return product.name === productName;
//     });

//     if (!gottenProduct) {
//         return 'This products is not available';
//     }
//     return gottenProduct;
// };
// console.log(getProduct('Monitor'));

// Return products with stocks above zero
// function getAvailableProducts() {
//     return products.filter(function ({ quantity }) {
//         if (quantity >= 1) {
//             return quantity;
//         };
//     });
// }
// console.log(getAvailableProducts())

// Return products with zero quantity
// function getOutOfStockProducts() {
//     return products.filter(function ({ quantity }) {
//         return quantity === 0;
//     });
// }
// console.log(getOutOfStockProducts());

// Calculate total value of all stock
// function getTotalInventoryValue() {
//     return getAvailableProducts().map(function (product) {
//         return product.price * product.quantity;
//     }).reduce(function (startingVal, product) {
//         return startingVal + product;
//     }, 0);

// return products.reduce(function (total, product) {
//     return total + (product.price * product.quantity);
// }, 0);

// return products.forEach(function(product){
//     console.log(`${product.name} = ${product.price * product.quantity}`)
// })
// };
// console.log(getTotalInventoryValue())

// // Return products with quantity below 5
// function getLowStockProducts() {
//     return products.filter(function ({ quantity }) {
//         return quantity < 5;
//     })
// }
// console.log(getLowStockProducts())

// Readable report
// function getInventoryReport() {
//     return `
//         Available products: ${getAvailableProducts().length}
//         Out-of-stock products: ${getOutOfStockProducts().length}
//         Low-stock products: ${getLowStockProducts().length}
//         Total inventory value: ${getTotalInventoryValue()}
//     `
// }
// console.log(getInventoryReport());



// Working Exercise 4
// const expenses = [
//     { id: 1, title: "Food", category: "Feeding", amount: 5000 },
//     { id: 2, title: "Transport", category: "Movement", amount: 3000 },
//     { id: 3, title: "Internet", category: "Utilities", amount: 10000 },
//     { id: 4, title: "Lunch", category: "Feeding", amount: 4000 },
//     { id: 5, title: "Electricity", category: "Utilities", amount: 7000 },
//     { id: 6, title: "Bus fare", category: "Movement", amount: 2000 }
// ];

// find an expense by title
// function getExpense(expenseTitle) {
//     let expenseT = expenses.find(function (expense) {
//         return expense.title === expenseTitle;
//     });
//     if (!expenseT) {
//         return 'Not available'
//     };
//     return expenseT;
// };
// console.log(getExpense('Bus fare'));

// calculate all expenses
// function getTotalExpenses() {
//     return expenses.reduce(function (startingVal, { amount }) {
//         return startingVal + amount;
//     }, 0);
// };
// console.log(getTotalExpenses());

// get expenses in a category
// function getExpensesByCategory(category) {
//     let expenseByCategory = expenses.filter(function (expense) {
//         return expense.category === category;
//     });
//     if (expenseByCategory.length < 1) {
//         return 'Cant find category'
//     }
//     return expenseByCategory;
// };
// console.log(getExpensesByCategory('Movement'));

// find the most expensive transaction
// function getHighestExpense() {
//     if (expenses.length === 0) return null;

//     return expenses.reduce(function (highest, expense) {
//         if (expense.amount > highest.amount) {
//             return expense;
//         }
//         return highest;
//     }, expenses[0]);
// };
// console.log(getHighestExpense())

// Calculate average expense
// function getAverageExpense() {
//     if (expenses.length === 0) return 0;

//     return getTotalExpenses() / expenses.length;
// }
// console.log(getAverageExpense())

// Generate a readable summary
// function getExpenseReport() {
//     if (expenses.length === 0) {
//         return "No expenses recorded.";
//     }

//     function calculateTotalCategoryExpenses(expensesByCategory) {
//         return getExpensesByCategory(expensesByCategory).reduce(function (startingVal, { amount }) {
//             return startingVal + amount;
//         }, 0)
//     };
//     function formatNaira(amount) {
//         return new Intl.NumberFormat('en-NG', {
//             style: 'currency',
//             currency: 'NGN'
//         }).format(amount);
//     }
// console.log(calculateTotalCategoryExpenses('Movement'))
//     return `
//         Total expenses: ${formatNaira(getTotalExpenses())}
//         Feeding: ${formatNaira(calculateTotalCategoryExpenses("Feeding"))}
//         Movement: ${formatNaira(calculateTotalCategoryExpenses("Movement"))}
//         Utilities: ${formatNaira(calculateTotalCategoryExpenses("Utilities"))}
//         Highest expense: ${getHighestExpense().title}, ${formatNaira(getHighestExpense().amount)}
//         Average expense: approximately ${formatNaira(getAverageExpense().toFixed(2))}
//     `
// }
// console.log(getExpenseReport());


// Working Exercise 5
// const contacts = [
//     { id: 1, name: "David", phone: "08012345678", email: "david@example.com" },
//     { id: 2, name: "Sarah", phone: "08023456789", email: "sarah@example.com" },
//     { id: 3, name: "John", phone: "08034567890", email: "john@example.com" },
//     { id: 4, name: "Mary", phone: "08045678901", email: "mary@example.com" }
// ];

// find a contact by id
// function getContact(id) {
//     return contacts.find(function (contact) {
//         return contact.id === id;
//     });
// };
// console.log(getContact(4))

// function createNewContact() {
//     const newContact = {};
//     newContact.id = 5;
//     let idAlreadyAvailable = contacts.some(contact => {
//         return contact.id === newContact.id;
//     });
//     if (idAlreadyAvailable) {
//         return null;
//     }
//     newContact.name = "Sunday";
//     newContact.phone = "09126726781";
//     newContact.email = "sunday@example.com";

// tutor answer
// newContact = {
//     id: 5,
//     name: "Sunday",
//     phone: "09126726781",
//     email: "sunday@example.com"
// }

// return newContact;
// }
// console.log(createNewContact())

// Add a new contact
// function addContact(contact) {
//     if (!contact) {
//         return contacts;
//     }
//     contacts.push(contact)
//     return contacts;

// tutor answer
// if (!contact || contacts.some(item => item.id === contact.id)) {
//     return false;
// }
// contacts.push(contact);
// return true;
// };
// console.log(addContact(createNewContact()));

// Update an existing contact
// function detailsForUpdate() {
//     const contactForUpdate = {
//         name: 'Dejo',
//         phone: '09222381313',
//         email: 'Dejo@example.com'
//     };
//     return contactForUpdate;
// }
// console.log(detailsForUpdate())

// function updateContact(id, updatedDetails) {
//     let contactFind = contacts.find(function (contact) {
//         return contact.id === id;
//     })
//     if (!contactFind) {
//         return "Id Never exist";
//     }

//     for (let i = 0; i < contacts.length; i++){
//       if (contacts[i].id === id){
//         contacts[i] = { id, ...updatedDetails };
//         return contacts;
//       }
//     }

// tutor answer
// const index = contacts.findIndex(contact => contact.id === id);
// if (index === -1) return false;
// contacts[index] = {
//     ...contacts[index],
//     ...updatedDetails
// };
// return true;
// }
// console.log(updateContact(3, detailsForUpdate()))

// Delete a contact
// function deleteContact(id) {
//     let contactFind = contacts.find(function (contact) {
//         return contact.id === id;
//     })
//     if (!contactFind) {
//         return "Id Never exist already";
//     }

//     for (let i = 0; i < contacts.length; i++) {
//         if (contacts[i].id === id) {
//             contacts.splice(i, 1)
//         }
//     }
//     return contacts

// tutor answer
//      const index = contacts.findIndex(contact => contact.id === id);
//     if (index === -1) return false;
//     contacts.splice(index, 1);
//     return true;
// }
// console.log(deleteContact(8));

// search contact by name
// function searchContacts(searchTerm) {
//     let CapitalizeSearch = searchTerm.charAt(0).toUpperCase() + searchTerm.slice(1)
//     let searchByName = contacts.filter(function (contact) {
//         return contact.name === CapitalizeSearch;
//     });
//     if (searchByName.length === 0) {
//         return "cant find the name you searched for"
//     }
//     return searchByName;
// }
// console.log(searchContacts('mary'))

// Return all contacts
// function getAllContacts() {
//     return contacts;
// }
// console.log(getAllContacts())


// working exercise 6
// const tasks = [
//     { id: 1, title: "Study JavaScript", priority: "High", completed: false },
//     { id: 2, title: "Read documentation", priority: "Medium", completed: true },
//     { id: 3, title: "Build a project", priority: "High", completed: false },
//     { id: 4, title: "Review Git", priority: "Low", completed: false },
//     { id: 5, title: "Practise CSS", priority: "Medium", completed: true }
// ];

// Find a task by id
// function getTask(id) {
//     let taskFinded = []
//     for (let i = 0; i < tasks.length; i++) {
//         if (tasks[i].id === id) {
//             taskFinded.push(tasks[i]);
//         }
//     }
//     if (taskFinded.length === 0) {
//         return "cannot find the id you are looking for"
//     }
//     return taskFinded;

    // let taskFinded = tasks.find(function (task) {
    //     return task.id === id;
    // });
    // if (!taskFinded) {
    //     return "cannot find the id you are looking for"
    // }
    // return taskFinded;

    // tutor answer
    // return tasks.find(task => task.id === id) || null;
// }
// console.log(getTask(5))

// add a new task
// function addTask(task) {
//     let taskCheck = tasks.some(unitTask => {
//         return unitTask.id === task.id;
//     })
//     if(!taskCheck){
//         tasks.push(task);
//         return tasks
//     }
//     return "Task id already exist";

// }
// let taskToAdd = { id: 6, title: 'Learn Stock', priority: 'High', completed: false }
// console.log(addTask(taskToAdd))

// mark a task as completed
// function completeTask(id) {
//     const idIndex = tasks.findIndex(task => {
//         return task.id === id;
//     })

    // if (idIndex === -1) return false; //tutor answer

//     tasks[idIndex] = {
//         ...tasks[idIndex], completed: true
//     }
//     return tasks;
// }
// console.log(completeTask(1))

// delete a task
// function deleteTask(id) {
    // const getTaskIndex = tasks.findIndex(task => {
    //     return task.id === id;
    // });

    // if (index === -1) return false; //tutor answer

    // tasks.splice(getTaskIndex, 1);
    // return tasks;

//     for (let i = 0; i < tasks.length; i++){
//         if(tasks[i].id === id){
//             tasks.splice(i, 1);
//         }
//     }
//     return tasks;
// }
// console.log(deleteTask(1));

// return completed task
// function getCompletedTasks() {
//     return tasks.filter(({ completed }) => {
//         return completed === true;
//     })

    // return tasks.filter(task => task.completed); simplified tutor answer
// }
// console.log(getCompletedTasks())

// return incomplete task
// function getPendingTasks() {
//     return tasks.filter(({ completed }) => {
        // return !completed;
        // or
        // return completed !== true;

        // return tasks.filter(task => !task.completed); //tutor answer simplified
//     })
// }
// console.log(getPendingTasks())

// sort high - medium - low
// function sortTasksByPriority() {
    // return tasks.sort(function(a, b){
    //     return a.priority.localeCompare(b.priority);
    // })

    // tutor answer
//     const priorityOrder = {
//         High: 1,
//         Medium: 2,
//         Low: 3
//     };
//     return tasks.sort(function(a, b) {
//         return priorityOrder[a.priority] - priorityOrder[b.priority];
//     });
// }
// console.log(sortTasksByPriority())

// return a summary of a task statistics
// function getTaskSummary() {
//     return `
//     Tasks Completed: ${getCompletedTasks().length}
//     Task Pending: ${getPendingTasks().length}
//     All Tasks: ${tasks.length}
//     `
// }
// console.log(getTaskSummary())


// working exercise 7
const products = [
    { id: 1, name: "Laptop", price: 750000 },
    { id: 2, name: "Mouse", price: 12000 },
    { id: 3, name: "Keyboard", price: 25000 },
    { id: 4, name: "Monitor", price: 180000 }
];

let cart = [];
