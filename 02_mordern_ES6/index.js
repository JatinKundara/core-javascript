/* 
1. Variables: let and const

Replaced var to provide block scoping ({ ... }) and prevent accidental redeclarations.
• const. Use by default for values that shouldn't be reassigned.
• let. Use only when a variable needs to be reassigned (like loop counters).
*/

const API_URL = "https://example.com";
let score = 0;
score += 10; // Valid



/* 
2. Arrow Functions (=>)

Provide a shorter syntax for writing functions and automatically inherit this from their surrounding scope.
*/

// Implicit return (single expression)
const add = (a, b) => a + b;

// Single parameter (parentheses optional)
const double = n => n * 2;

// Returning an object requires parentheses
const createUser = name => ({ name, role: "guest" });



/*
3. Template Literals

Use backticks (`) instead of quotes for string interpolation (${...}) and multi-line strings.
*/

const user = "Anjali";
const greeting = `Hello, ${user}! Welcome back.`;



/*
4. Destructuring

Unpacks values from arrays or properties from objects into distinct variables.
*/ 

// Object destructuring (with default value)
const person = { name: "Alex", age: 28 };
const { name, role = "member" } = person;

// Array destructuring
const colors = ["red", "green", "blue"];
const [first, , third] = colors; // "red", "blue"



/*
5. Spread & Rest Operators (...)

Both use three dots (...), but serve opposite purposes depending on context.
*/ 
// Spread: Expands arrays/objects (great for immutable updates)

const nums = [1, 2, 3];
const moreNums = [...nums, 4, 5]; // [1, 2, 3, 4, 5]

const updatedPerson = { ...person, age: 29 };

// Rest: Collects remaining arguments into an array
const sumAll = (...numbers) => numbers.reduce((total, n) => total + n, 0);



/*
6. Default Parameters & Enhanced Object Literals

Set fallback values directly in function signatures, and omit redundant key-value names in objects.
*/

// Default parameter
const greet = (name = "Guest") => `Hi, ${name}`;

// Shorthand properties & dynamic keys
const status = "online";
const key = "level";
const player = {
  status,        // Same as status: status
  [key]: 42      // Dynamic property name
};



/*
7. Modules (import / export)

Allows splitting code into reusable files natively
*/ 

// math.js
export const PI = 3.14;
export const square = x => x * x;

// app.js
import { PI, square } from './math.js';



/*
8. Asynchronous JS: Promises & async/await

Replaced nested callbacks with readable asynchronous flows (further detailed in this Medium ES6+ CheatSheet).
*/ 

const fetchUser = async (id) => {
  try {
    const response = await fetch(`/users/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch:", error);
  }
};



/*
9. Post-ES6 Essentials (ES2020+)

Modern codebases frequently pair ES6 with newer additions like Optional Chaining (?.) and Nullish Coalescing (??):
*/ 

// Safely access nested properties without throwing errors
const city = user?.address?.city ?? "Unknown City";
