
// 1. Function to calculate the area of a rectangle
function calculateArea(length: number, width: number): number {
  return length * width;
}

// 2. Function to display user details
function displayUser(name: string, age: number): void {
  console.log(`Name: ${name}, Age: ${age}`);
}

// 3. Function with optional parameter
function getFullName(firstName: string, lastName?: string): string {
  return lastName ? `${firstName} ${lastName}` : firstName;
}

// 4. Function with default parameter
function calculateDiscount(price: number, discount: number = 10): number {
  return price - (price * discount) / 100;
}

// 5. Function with rest parameter
function getSum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

// 6. Arrow function
const isAdult = (age: number): boolean => age >= 18;

// Test functions
console.log("Area:", calculateArea(10, 5));
displayUser("Mohit", 24);
console.log("Full Name:", getFullName("Mohit", "Singh"));
console.log("Discounted Price:", calculateDiscount(1000));
console.log("Sum:", getSum(10, 20, 30, 40));
console.log("Is Adult:", isAdult(24));
