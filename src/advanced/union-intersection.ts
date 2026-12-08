
// 1. Union type
type UserId = number | string;

function displayUserId(id: UserId): void {
  console.log("User ID:", id);
}

displayUserId(101);
displayUserId("USER102");

// 2. Literal type
type PaymentStatus = "pending" | "completed" | "failed";

function processPayment(status: PaymentStatus): void {
  console.log("Payment:", status);
}

processPayment("completed");

// 3. Intersection type
type User = {
  id: number;
  name: string;
};

type Admin = {
  role: string;
  permissions: string[];
};

type AdminUser = User & Admin;

const admin: AdminUser = {
  id: 1,
  name: "Mohit",
  role: "Administrator",
  permissions: ["create", "update", "delete"]
};

console.log("Admin:", admin);

// 4. Discriminated union
type ApiResponse =
  | { status: "success"; data: string }
  | { status: "error"; message: string };

function handleApiResponse(response: ApiResponse): void {
  if (response.status === "success") {
    console.log(response.data);
  } else {
    console.log(response.message);
  }
}

handleApiResponse({
  status: "success",
  data: "User registered successfully"
});
