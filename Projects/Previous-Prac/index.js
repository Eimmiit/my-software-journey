// working Exercise
const students = [
  {
    id: 1,
    name: "David",
    department: "Computer Science",
    score: 85
  },
  {
    id: 2,
    name: "Sarah",
    department: "Mathematics",
    score: 72
  },
  {
    id: 3,
    name: "John",
    department: "Computer Science",
    score: 45
  },
  {
    id: 4,
    name: "Mary",
    department: "Physics",
    score: 91
  }
];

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



let highestScoringStudent = students.reduce(function(highest, student){
    if (highest.score < student.score){
        return student
    }
    return highest;
}, students[0]);
console.log(highestScoringStudent)

let lowestScoringStudent = students.reduce(function(lowest, student){
    if (lowest.score > student.score){
        lowest = student;
    }
    return lowest;
}, students[0]);
console.log(lowestScoringStudent)

let passedStudents = students.filter(function(student){
    return student.score >= 50;
})
console.log(passedStudents)

let failedStudents = students.filter(function(student){
    return student.score < 50;
})
console.log(failedStudents);

let getTotalScore = students.reduce(function(count, student){
    return count + student.score;
}, 0);
let overallAverage = getTotalScore / students.length
console.log(overallAverage)

function studentAnalytics(){
   return ` 
   ===== Students Analytics =====
   Total Student: ${students.length}

   Highest Scoring Student: ${highestScoringStudent.name}
   Highest Score: ${highestScoringStudent.score}

   Lowest Scoring Student: ${lowestScoringStudent.name}
   Lowest Score: ${lowestScoringStudent.score}

   Passed: ${passedStudents.length}
   Passed: ${failedStudents.length}

   Overall Average: ${overallAverage}
   `

    
}
console.log(studentAnalytics());