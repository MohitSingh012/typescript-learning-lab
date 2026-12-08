
// 1. Create a User type

type User = {
  id: number;
  name: string;
  email: string;
};


// 2. Create an asynchronous function

function fetchUser(id: number): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 101) {
        resolve({
          id: 101,
          name: "Mohit",
          email: "mohit@example.com"
        });
      } else {
        reject(new Error("User not found"));
      }
    }, 1000);
  });
}


// 3. Use async/await

async function getUser(): Promise<void> {
  try {
    const user = await fetchUser(101);

    console.log("User:", user);
    console.log("Name:", user.name);
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log("Error:", error.message);
    }
  }
}


// 4. Promise.all example

async function fetchDashboard(): Promise<void> {
  const [user, posts, notifications] = await Promise.all([
    Promise.resolve("User data"),
    Promise.resolve("Post data"),
    Promise.resolve("Notification data")
  ]);

  console.log(user);
  console.log(posts);
  console.log(notifications);
}


// 5. Promise.allSettled example

async function checkServices(): Promise<void> {
  const results = await Promise.allSettled([
    Promise.resolve("Database connected"),
    Promise.reject(new Error("Email service unavailable")),
    Promise.resolve("API connected")
  ]);

  console.log("Service results:", results);
}


// 6. Generic async function

async function getData<T>(data: T): Promise<T> {
  return data;
}


async function main(): Promise<void> {
  await getUser();

  await fetchDashboard();

  await checkServices();

  const result = await getData<number>(500);

  console.log("Generic result:", result);
}

main();
