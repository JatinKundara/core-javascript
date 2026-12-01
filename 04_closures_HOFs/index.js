/*
In JavaScript, higher-order functions are functions that take other functions as arguments or return them, while closures allow an inner function to remember and access variables from its outer scope even after the outer function has finished executing.

Because JavaScript treats functions as first-class objects, these two concepts frequently work together to create clean, modular, and stateful code.
*/ 



/*

1. Higher-Order Functions (HOFs)

A higher-order function operates on other functions in one of two ways:
• Accepting a function as an argument (Callbacks). Built-in array methods like .map(), .filter(), and .reduce() are common examples.
*/ 

const numbers = [1, 2, 3, 4];
// .map() is the higher-order function; the arrow function is the callback
const doubled = numbers.map(num => num * 2); // [2, 4, 6, 8]

/*
Returning a new function. This acts like a "function factory" that generates customized functions on the fly
*/ 

function greet(greeting) {
  return function(name) {
    console.log(`${greeting}, ${name}!`);
  };
}
const sayHello = greet("Hello");
sayHello("Alice"); // "Hello, Alice!"



/*
2. Closures

As detailed in the MDN Closures Guide, a closure is created every time a function is defined inside another function. The inner function "closes over" its surrounding lexical environment, giving it persistent, private memory.
*/ 

function createCounter() {
  let count = 0; // Private variable trapped in closure

  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2

// Even though createCounter() has finished running, the returned inner function still holds a reference to count and can update it across multiple calls.



/*
How They Work Together

When a higher-order function returns a function, closures are what make that returned function useful.
For example, combining both concepts allows you to build memoization (caching expensive function results) or currying (breaking down multi-argument functions):
*/ 

// HOF accepting a function (fn) and returning a new function
function createMultiplier(multiplier) {
  // The returned function forms a closure over 'multiplier'
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10 (remembers multiplier = 2)
console.log(triple(5)); // 15 (remembers multiplier = 3)
