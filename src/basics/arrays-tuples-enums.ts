
// 1. Array
let studentNames: string[] = [
  "Rahul",
  "Amit",
  "Mohit",
  "Vikas"
];

studentNames.push("Rohan");

console.log("Students:", studentNames);

// 2. Tuple
let student: [number, string, boolean] = [
  101,
  "Mohit",
  true
];

console.log("Student ID:", student[0]);
console.log("Student Name:", student[1]);
console.log("Is Active:", student[2]);

// 3. Enum
enum UserRole {
  Admin = "ADMIN",
  Student = "STUDENT",
  Teacher = "TEACHER"
}

let role: UserRole = UserRole.Student;

console.log("User Role:", role);

// 4. Function using enum
function displayRole(userRole: UserRole): void {
  console.log("Assigned Role:", userRole);
}

displayRole(UserRole.Admin);
