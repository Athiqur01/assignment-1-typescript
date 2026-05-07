Generics in TypeScript: Reusable Code Without Losing Type Safety

Introduction:
In TypeScript, generics let us write functions, classes, and interfaces that work with multiple data types while still preserving strict type safety. Instead of locking a function to one specific type, generics allow the type to be passed in as a parameter, making code reusable and flexible without becoming unsafe.Without generics, developers often duplicate code or fall back to any, which removes type safety.

Body Paragraph 1: Generic Functions

A generic function uses a type variable (commonly T) to represent a flexible type.

function identity<T>(value: T): T {
  return value;
}

Now TypeScript remembers the exact type passed in:

const a = identity<string>("hello");
const b = identity<number>(42);

TypeScript can infer the type automatically:

const c = identity("hello"); // inferred as string

So c.toUpperCase() is safe because TypeScript knows it’s a string.


Body Paragraph 2: Generics in Arrays and Data Structures

Generics are widely used in built-in structures like arrays.

function getFirst<T>(arr: T[]): T {
  return arr[0];
}

Usage:

const num = getFirst([1, 2, 3]); 
const str = getFirst(["a", "b"]); 

TypeScript preserves the correct return type based on input.

Body Paragraph 3: Generic Interfaces

Generics also make interfaces reusable across different data models.

interface ApiResponse<T> {
  data: T;
  success: boolean;
}

Now we can reuse it safely:

type User = {
  name: string;
};

const userResponse: ApiResponse<User> = {
  data: { name: "Alice" },
  success: true
};

Type safety is preserved because data is strictly known to be a User.


Body Paragraph 4: Generic Classes
Classes can also use generics to stay flexible:

class Box<T> {
  constructor(public value: T) {}

  getValue(): T {
    return this.value;
  }
}

Usage:

const numberBox = new Box<number>(10);
const stringBox = new Box<string>("hello");

Each instance retains its own strict type.


Body Paragraph 5: Constraints in Generics
ometimes we want to limit allowed types using constraints.

function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

Now only types with a length property are allowed:
getLength("hello"); 
getLength([1, 2, 3]);

But this would fail:

getLength(123); //number has no length

Conclusion

Generics in TypeScript provide a powerful way to build reusable, flexible, and strongly typed components. Instead of losing type safety with any, generics preserve the relationship between input and output types using type variables like T. They allow functions, interfaces, and classes to adapt to different data structures while still ensuring compile-time safety. Combined with TypeScript’s type inference and constraints, generics are one of the key features that make scalable and safe application design possible.