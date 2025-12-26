// How will you add a new student to the existing array?
 
//Validate that marks are between 0 and 100
 
//What should happen if invalid marks are entered?

const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

function addStudent(name, marks) {
  // Validation
  if (marks < 0 || marks > 100) {
    console.error("Invalid marks! Marks must be between 0 and 100.");
    return;
  }

  // Add new student
  students.push({ name, marks });
  console.log("Student added successfully.");
}

// Example usage
addStudent("Kiran", 85);   
addStudent("Sita", 120);   
