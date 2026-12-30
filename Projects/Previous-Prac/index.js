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
const products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 750000,
        quantity: 5
    },
    {
        id: 2,
        name: "Mouse",
        category: "Accessories",
        price: 12000,
        quantity: 20
    },
    {
        id: 3,
        name: "Keyboard",
        category: "Accessories",
        price: 25000,
        quantity: 0
    },
    {
        id: 4,
        name: "Monitor",
        category: "Electronics",
        price: 180000,
        quantity: 8
    },
    {
        id: 5,
        name: "USB Cable",
        category: "Accessories",
        price: 5000,
        quantity: 2
    }
];