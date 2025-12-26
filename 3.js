// How will you find and display the list of students who have passed, if the pass mark is 50 (Use filter())

const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

const passedStudents = students.filter(student => student.marks >= 50);

passedStudents.forEach(student => {
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});
