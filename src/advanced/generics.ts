
// 1. Generic identity function

function identity<T>(value: T): T {
  return value;
}

console.log(identity<number>(100));
console.log(identity<string>("TypeScript"));


// 2. Generic array function

function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

console.log(getFirst([10, 20, 30]));
console.log(getFirst(["Mohit", "Rahul", "Amit"]));


// 3. Multiple generic parameters

function createPair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

console.log(createPair(101, "Mohit"));


// 4. Generic constraint

function getItemLength<T extends { length: number }>(item: T): number {
  return item.length;
}

console.log(getItemLength("Hello"));
console.log(getItemLength([10, 20, 30]));


// 5. Generic API response

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

type User = {
  id: number;
  name: string;
  email: string;
};

const userResponse: ApiResponse<User> = {
  success: true,
  message: "User fetched successfully",
  data: {
    id: 101,
    name: "Mohit",
    email: "mohit@example.com"
  }
};

console.log(userResponse.data.name);


// 6. Generic class

class Repository<T> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  getAll(): T[] {
    return this.items;
  }
}

const userRepository = new Repository<User>();

userRepository.add({
  id: 102,
  name: "Rahul",
  email: "rahul@example.com"
});

console.log(userRepository.getAll());
