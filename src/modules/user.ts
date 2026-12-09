export interface User {
  id: number;
  name: string;
  email: string;
}

export function createUser(name: string, email: string): User {
  return {
    id: 1,
    name,
    email
  };
}

export function displayUser(user: User): void {
  console.log("User:", user.name);
  console.log("Email:", user.email);
}