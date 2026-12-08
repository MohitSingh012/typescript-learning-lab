
// Base User Type

type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
  age: number;
};


// 1. Partial

type UpdateUser = Partial<User>;

const updateData: UpdateUser = {
  name: "Rahul",
  age: 25
};

console.log("Update Data:", updateData);


// 2. Required

type CompleteUser = Required<User>;

const completeUser: CompleteUser = {
  id: 101,
  name: "Mohit",
  email: "mohit@example.com",
  password: "secure123",
  phone: "9876543210",
  age: 24
};

console.log("Complete User:", completeUser);


// 3. Readonly

type ReadonlyUser = Readonly<User>;

const readonlyUser: ReadonlyUser = {
  id: 102,
  name: "Amit",
  email: "amit@example.com",
  password: "password123",
  age: 23
};

console.log("Readonly User:", readonlyUser);


// 4. Pick

type PublicUser = Pick<User, "id" | "name" | "email">;

const publicUser: PublicUser = {
  id: 103,
  name: "Rahul",
  email: "rahul@example.com"
};

console.log("Public User:", publicUser);


// 5. Omit

type SafeUser = Omit<User, "password">;

const safeUser: SafeUser = {
  id: 104,
  name: "Vikas",
  email: "vikas@example.com",
  age: 25
};

console.log("Safe User:", safeUser);


// 6. Record

type UserRole = "admin" | "student" | "teacher";

const rolePermissions: Record<UserRole, string[]> = {
  admin: ["create", "update", "delete"],
  student: ["view"],
  teacher: ["view", "update"]
};

console.log("Permissions:", rolePermissions);


// 7. Exclude and Extract

type Status = "pending" | "success" | "failed";

type ValidStatus = Exclude<Status, "failed">;
type FailedStatus = Extract<Status, "failed">;

const currentStatus: ValidStatus = "pending";
const failedStatus: FailedStatus = "failed";

console.log("Current Status:", currentStatus);
console.log("Failed Status:", failedStatus);


// 8. NonNullable

type UserName = string | null | undefined;

type ValidUserName = NonNullable<UserName>;

const username: ValidUserName = "Mohit";

console.log("Username:", username);


// 9. ReturnType

function getProduct() {
  return {
    id: 1,
    name: "Laptop",
    price: 50000
  };
}

type Product = ReturnType<typeof getProduct>;

const product: Product = getProduct();

console.log("Product:", product);
