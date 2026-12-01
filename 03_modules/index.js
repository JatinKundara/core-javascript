/*
JavaScript modules are separate, reusable files that allow you to split large codebases into smaller, self-contained units using export and import statements. Instead of dumping all variables into a shared global scope, each module keeps its own private scope, preventing naming conflicts and making complex apps much easier to maintain.

*/ 



/*
1. Named Exports
Use these when a file exports multiple values, functions, or classes. Importers must use the exact exported name inside curly braces.
*/ 

// math.js
export const PI = 3.14159;
export function add(a, b) {
  return a + b;
}

// main.js
import { PI, add } from './math.js';
console.log(add(2, PI));



/*
2. Default Exports
Use these when a module focuses on one main value or class. A file can only have one default export, and importers can name it whatever they want without curly braces.
*/ 

// logger.js
export default function log(message) {
  console.log(`[LOG]: ${message}`);
}

// main.js
import printLog from './logger.js';
printLog('App started');



/*
3. Dynamic Imports
If you only need a module conditionally or want to lazy-load code for better performance, use the function-like import() syntax, which returns a Promise.
*/ 

button.addEventListener('click', async () => {
  const { heavyTask } = await import('./heavyTask.js');
  heavyTask();
});
