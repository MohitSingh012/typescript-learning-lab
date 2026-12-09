import {
  createUser,
  displayUser,
  createProduct
} from "./index.js";

const user = createUser("Mohit", "mohit@example.com");
displayUser(user);

const product = createProduct("Laptop", 60000);
console.log("Product:", product);