
// 1. User class

class User {
  constructor(
    public id: number,
    public name: string,
    public email: string
  ) {}

  displayUser(): void {
    console.log("User:", this.name);
    console.log("Email:", this.email);
  }
}

const user = new User(101, "Mohit", "mohit@example.com");

user.displayUser();


// 2. Encapsulation

class BankAccount {
  private balance: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("Invalid deposit amount");
    }

    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount(5000);

account.deposit(2000);

console.log("Balance:", account.getBalance());


// 3. Inheritance and overriding

class Employee {
  constructor(public name: string) {}

  work(): void {
    console.log(this.name, "is working");
  }
}

class Developer extends Employee {
  override work(): void {
    console.log(this.name, "is writing code");
  }
}

const developer = new Developer("Mohit");

developer.work();


// 4. Static

class Calculator {
  static add(a: number, b: number): number {
    return a + b;
  }
}

console.log("Addition:", Calculator.add(10, 20));


// 5. Abstract class

abstract class Payment {
  constructor(public amount: number) {}

  abstract process(): void;
}

class CardPayment extends Payment {
  override process(): void {
    console.log("Processing card payment:", this.amount);
  }
}

const payment = new CardPayment(1500);

payment.process();


// 6. Interface implementation

interface NotificationService {
  send(message: string): void;
}

class EmailNotification implements NotificationService {
  send(message: string): void {
    console.log("Email notification:", message);
  }
}

const notification = new EmailNotification();

notification.send("Welcome to our application!");
