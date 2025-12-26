// How can you identify the top-scoring student from the array (Use reduce() or sort())

const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

const topStudent = students.reduce((top, current) => {
  return current.marks > top.marks ?  current : top;
});

console.log(`Top Scorer: ${topStudent.name}, Marks: ${topStudent.marks}`);
