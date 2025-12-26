// How can you calculate the average marks of all students using an array method (Use reduce())

const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

const totalMarks = students.reduce((sum, student) => {
  return sum + student.marks;
}, 0);

const averageMarks = totalMarks / students.length;

console.log(`Average Marks: ${averageMarks}`);
