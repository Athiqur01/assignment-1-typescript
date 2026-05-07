Why any Is a Type Safety Hole and Why unknown Is the Safer Choice in TypeScript

Introduction

In TypeScript, one of the main goals is to provide type safety so developers can catch errors before running their code. However, TypeScript also includes special types like any and unknown for situations where the exact type of data is not known in advance.

Although both can hold any kind of value, they behave very differently. The any type completely disables type checking, while unknown forces developers to verify a value’s type before using it. This is why any is often called a type safety hole, and unknown is considered the safer alternative.

Problem with any

The any type tells TypeScript to skip type checking for a variable. Once a value is typed as any, any operation can be performed on it without warnings.Even though some of these operations are invalid, TypeScript allows them because any bypasses the type system completely.

This can easily lead to runtime errors:

let age: any = 20;

console.log(age.toUpperCase());

the code compiles successfully, but it crashes at runtime because numbers do not have a toUpperCase() method.For this reason, any is known as a type safety hole. It removes the protection TypeScript is designed to provide.

Why unknown Is Safer

The unknown type also accepts any value, but unlike any, it does not allow arbitrary operations without checking the type first.

Example:
let value: unknown = "hello";

value.toUpperCase();

This produces an error because TypeScript does not yet know whether value is actually a string.

Before using the value, developers must verify its type:
let value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}

This makes unknown much safer because it prevents unsafe operations on uncertain data.

What Is Type Narrowing?

Type narrowing is the process of reducing a broad type into a more specific type through conditional checks.

Common Type Narrowing Techniques
Using typeof

The typeof operator is commonly used for primitive values.

let data: unknown = 42;

if (typeof data === "number") {
  console.log(data.toFixed(2));
}
Using instanceof

instanceof is useful for checking class instances.

let date: unknown = new Date();

if (date instanceof Date) {
  console.log(date.getFullYear());
}

Conclusion

In TypeScript, any and unknown may appear similar because both can store values of any type. However, their behavior is fundamentally different. The any type disables type checking entirely, making it a “type safety hole” that can introduce hidden runtime bugs. In contrast, unknown preserves TypeScript’s safety features by requiring developers to verify a value’s type before using it.

Type narrowing plays a critical role in making unknown practical and safe. By using checks such as typeof, instanceof, and the in operator, developers can gradually narrow uncertain data into reliable types. Because of these protections, unknown is generally the preferred choice when handling unpredictable or external data in TypeScript.