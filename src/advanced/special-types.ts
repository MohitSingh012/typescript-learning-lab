
// 1. Any
let flexibleValue: any = "Hello";
flexibleValue = 100;
flexibleValue = true;

console.log("Any:", flexibleValue);

// 2. Unknown
function processInput(input: unknown): void {
  if (typeof input === "string") {
    console.log("Uppercase:", input.toUpperCase());
  } else if (typeof input === "number") {
    console.log("Double:", input * 2);
  } else {
    console.log("Unsupported input");
  }
}

processInput("typescript");
processInput(50);
processInput(true);

// 3. Never
function handleError(message: string): never {
  throw new Error(message);
}

// Uncomment to test the error:
// handleError("Something went wrong");

// 4. Type assertion
let userInput: unknown = "TypeScript Learning";

let userText = userInput as string;

console.log("Length:", userText.length);

// 5. Exhaustive checking
type OrderStatus = "pending" | "shipped" | "delivered";

function getOrderMessage(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "Order is pending";

    case "shipped":
      return "Order has been shipped";

    case "delivered":
      return "Order has been delivered";

    default: {
      const check: never = status;
      return check;
    }
  }
}

console.log(getOrderMessage("shipped"));
