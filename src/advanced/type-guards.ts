
// 1. typeof type guard

function displayValue(value: string | number): void {
  if (typeof value === "string") {
    console.log("Uppercase:", value.toUpperCase());
  } else {
    console.log("Double:", value * 2);
  }
}

displayValue("typescript");
displayValue(50);

// 2. instanceof type guard

class Car {
  drive(): void {
    console.log("Car is driving");
  }
}

class Bike {
  ride(): void {
    console.log("Bike is riding");
  }
}

function startVehicle(vehicle: Car | Bike): void {
  if (vehicle instanceof Car) {
    vehicle.drive();
  } else {
    vehicle.ride();
  }
}

startVehicle(new Car());
startVehicle(new Bike());

// 3. in operator

type Admin = {
  name: string;
  permissions: string[];
};

type Student = {
  name: string;
  course: string;
};

function displayDetails(user: Admin | Student): void {
  if ("permissions" in user) {
    console.log("Admin permissions:", user.permissions);
  } else {
    console.log("Student course:", user.course);
  }
}

// 4. Custom type guard

type User = {
  id: number;
  name: string;
};

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

const apiData: unknown = {
  id: 101,
  name: "Mohit"
};

if (isUser(apiData)) {
  console.log("Valid user:", apiData.name);
} else {
  console.log("Invalid user data");
}
