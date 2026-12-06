
// Define User interface
interface User {
  readonly id: number;
  name: string;
  email: string;
  age: number;
  phone?: string;
  isActive: boolean;
}

// Create users
const user1: User = {
  id: 101,
  name: "Mohit",
  email: "mohit@example.com",
  age: 24,
  isActive: true
};

const user2: User = {
  id: 102,
  name: "Rahul",
  email: "rahul@example.com",
  age: 23,
  phone: "9876543210",
  isActive: true
};

// Function accepting User interface
function displayUser(user: User): void {
  console.log("User ID:", user.id);
  console.log("Name:", user.name);
  console.log("Email:", user.email);
  console.log("Age:", user.age);
  console.log("Phone:", user.phone ?? "Not provided");
  console.log("Active:", user.isActive);
}

displayUser(user1);
console.log("----------------");
displayUser(user2);
