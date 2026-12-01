# Core JavaScript Interview Questions

## 1. Asynchronous JavaScript

**Q1. Synchronous vs asynchronous code?**

Synchronous code runs line by line and blocks. Asynchronous code starts a task and handles the result later.

**Q2. What is a callback, and what is callback hell?**

A callback is a function passed to another to run later. Callback hell is deeply nested callbacks that are hard to read and handle errors in.

**Q3. What is a Promise? Name its states.**

An object representing a future result. It is pending, then fulfilled or rejected. Once settled, it never changes.

**Q4. How does async/await work?**

An `async` function always returns a Promise. `await` pauses only that function, not the thread, until the Promise settles.

**Q5. How do you handle errors with async/await?**

Use `try/catch`, and `finally` for cleanup. Without it, a rejection propagates to the caller.

**Q6. `Promise.all` vs `allSettled` vs `race` vs `any`?**

| Method | Resolves when | Rejects when |
| --- | --- | --- |
| all | all fulfil | any one rejects |
| allSettled | all settle | never |
| race | first to settle fulfils | first to settle rejects |
| any | first fulfils | all reject |

**Q7. Sequential vs parallel await?**

```js
// Sequential: total time = A + B
const a = await getA();
const b = await getB();

// Parallel: total time = the slower one
const [x, y] = await Promise.all([getA(), getB()]);
```

**Q8. Why doesn't `await` work as expected inside `forEach`?**

`forEach` ignores returned Promises. Use `for...of` for sequential work, or `Promise.all(arr.map(...))` for parallel.

**Q9. What is an unhandled rejection?**

A rejected Promise with no handler. Modern Node (15+) crashes the process by default.

**Q10. How do you convert a callback API into a Promise?**

Use `util.promisify(fn)` or wrap it in `new Promise((resolve, reject) => ...)`.

**Q11. `return await` vs `return` inside try/catch?**

Only `return await` lets the local `catch` handle the rejection.

**Q12. Coding: retry a failing API call.**

```js
async function retry(fn, times = 3, delay = 500) {
  for (let i = 1; i <= times; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === times) throw err;
      await new Promise(r => setTimeout(r, delay * i));
    }
  }
}
```

## 2. Event loop and concurrency

**Q1. Is JavaScript single-threaded? How is it non-blocking?**

Your JS runs on one main thread. I/O is handed to the OS or libuv, and callbacks run when the stack is free.

**Q2. What are the call stack, microtask queue and callback queue?**

The stack holds running functions. Microtasks hold Promise callbacks and `queueMicrotask`. The callback (macrotask) queue holds timers and I/O callbacks.

**Q3. Which runs first: microtasks or macrotasks?**

All pending microtasks run before the next macrotask.

**Q4. What is the output?**

```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
process.nextTick(() => console.log(4));
console.log(5);
```

Answer (CommonJS script): `1 5 4 3 2`.

**Q5. What is the output?**

```js
async function run() {
  console.log('A');
  await null;
  console.log('B');
}
console.log('C');
run();
console.log('D');
```

Answer: `C A D B`.

**Q6. Name the phases of the Node.js event loop.**

Timers, pending callbacks, idle/prepare, poll, check, close callbacks.

**Q7. `process.nextTick` vs `setImmediate`?**

`nextTick` runs right after the current operation, before Promise callbacks in CommonJS. `setImmediate` runs in the check phase.

**Q8. `setTimeout(fn, 0)` vs `setImmediate`?**

In the main script the order is not guaranteed. Inside an I/O callback, `setImmediate` runs first.

**Q9. What blocks the event loop?**

Heavy loops, `readFileSync` in request handlers, huge `JSON.parse`, synchronous crypto and bad regex.

**Q10. How do you handle CPU-heavy work?**

Use worker threads, child processes or a job queue. Use clustering to serve requests on multiple cores.

**Q11. Concurrency vs parallelism?**

Concurrency is making progress on many tasks by interleaving. Parallelism is running them at the same instant.

**Q12. What is the libuv thread pool?**

Background threads (4 by default) for file system work, `dns.lookup` and some crypto. Network I/O does not use it.

## 3. Modern ES6+ syntax

**Q1. `var` vs `let` vs `const`?**

`var` is function-scoped. `let` and `const` are block-scoped. `const` blocks reassignment, not mutation.

**Q2. What is hoisting and the temporal dead zone?**

Declarations are registered before code runs. `var` starts as `undefined`; `let` and `const` throw if accessed before declaration.

**Q3. Arrow vs regular functions?**

Arrows have no own `this` or `arguments` and cannot be used with `new`.

**Q4. What is destructuring?**

Pulling values out of objects or arrays, with defaults and renaming.

```js
const { name: userName = 'Guest', ...rest } = req.body;
```

**Q5. Spread vs rest?**

Both use `...`. Spread expands values; rest collects them into an array or object.

**Q6. Shallow vs deep copy?**

Spread copies one level only. Use `structuredClone(obj)` for a deep copy of plain data.

**Q7. What are template literals?**

Backtick strings with `${}` interpolation and multiple lines. Never build SQL this way from user input; use parameterised queries.

**Q8. What does optional chaining do?**

`user?.address?.city` returns `undefined` instead of throwing when a link is `null` or `undefined`.

**Q9. `??` vs `||`?**

`??` falls back only on `null` or `undefined`. `||` falls back on any falsy value.

```js
0 || 10;  // 10
0 ?? 10;  // 0
```

**Q10. `==` vs `===`?**

`==` converts types before comparing; `===` does not.

**Q11. `Map` and `Set` vs objects and arrays?**

`Map` allows any key type and keeps insertion order. `Set` stores unique values.

**Q12. How does `this` get its value?**

From how a function is called: method call, `call`/`apply`/`bind`, `new`, or default. Arrows inherit it.

**Q13. Classes and prototypes?**

`class` is mostly cleaner syntax over prototype-based inheritance, with extras such as `#private` fields.

## 4. Modules

**Q1. CommonJS vs ES Modules?**

| Point | CommonJS | ES Modules |
| --- | --- | --- |
| Syntax | require, module.exports | import, export |
| Loading | synchronous, at runtime | statically analysed, evaluated asynchronously |
| Exports | value of module.exports | live bindings |
| Tree shaking | limited | well supported |
| `__dirname` | available | use import.meta |

**Q2. How do you enable ES Modules in Node?**

Use the `.mjs` extension or set `"type": "module"` in `package.json`.

**Q3. Default vs named exports?**

A module has one default export and any number of named ones. Named imports must match, or be renamed with `as`.

**Q4. `module.exports` vs `exports`?**

`exports` is a reference to `module.exports`. Reassigning `exports` breaks the link.

**Q5. Are modules cached?**

Yes. A module runs once and later imports reuse it, which is handy for a shared database pool.

**Q6. What is dynamic `import()`?**

It loads a module on demand and returns a Promise. It is used for code splitting.

**Q7. Can CommonJS and ES Modules be mixed?**

ESM can import CommonJS. CommonJS can use `import()`, and recent Node versions can `require()` ESM that has no top-level await.

**Q8. What is a circular dependency?**

Two modules import each other, so one may see a partly loaded value. Fix it by moving shared code to a third module.

## 5. Closures and higher-order functions

**Q1. What is a closure?**

A function that keeps access to variables from the scope where it was created, even after that scope returns.

**Q2. Where are closures used?**

Private state, factories, middleware configuration, memoisation, debounce and throttle.

**Q3. What is the output?**

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j));
```

Answer: `3 3 3 0 1 2`. `var` shares one binding; `let` creates one per iteration.

**Q4. What is a higher-order function?**

One that takes a function as an argument, returns one, or both.

**Q5. How do closures power Express middleware?**

```js
const requireRole = (role) => (req, res, next) => {
  if (req.user?.role !== role) return res.status(403).json({ error: 'Forbidden' });
  next();
};
app.delete('/users/:id', requireRole('admin'), deleteUser);
```

**Q6. How do you wrap async route handlers?**

Express 5 forwards rejected Promises to the error handler. In Express 4, use a wrapper:

```js
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
```

**Q7. Coding: write `once`.**

```js
function once(fn) {
  let done = false, result;
  return function (...args) {
    if (!done) { done = true; result = fn.apply(this, args); }
    return result;
  };
}
```

**Q8. Debounce vs throttle? Write debounce.**

Debounce waits for a pause. Throttle runs at most once per interval.

```js
function debounce(fn, ms) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}
```

**Q9. What is currying?**

Turning `f(a, b)` into `f(a)(b)`, so arguments can be fixed early.

**Q10. Can closures cause memory leaks?**

Yes, if a long-lived closure keeps large data reachable, such as an unbounded cache or forgotten listeners.

## 6. Array methods and data manipulation

**Q1. `map` vs `forEach`?**

`map` returns a new array. `forEach` returns `undefined`.

**Q2. `filter` vs `find` vs `some` vs `every`?**

`filter` returns all matches, `find` the first match. `some` and `every` return booleans.

**Q3. What does `reduce` do?**

It folds an array into one value. Pass an initial value, or an empty array throws.

**Q4. Which methods mutate the array?**

`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`. Use `toSorted`, `toReversed` and `toSpliced` for copies.

**Q5. Why is `[10, 1, 2].sort()` wrong for numbers?**

It compares strings, giving `[1, 10, 2]`. Use `sort((a, b) => a - b)`.

**Q6. What does `['1','2','3'].map(parseInt)` return?**

`[1, NaN, NaN]`, because `map` passes the index as the radix. Use `.map(Number)`.

**Q7. How do you loop over objects?**

`Object.keys`, `Object.values`, `Object.entries`, and `Object.fromEntries` to rebuild.

**Q8. Coding: remove sensitive fields from database rows.**

```js
const safe = users.map(({ password, ...user }) => user);
```

**Q9. Coding: group SQL join rows into orders with items.**

```js
const orders = Object.values(rows.reduce((acc, r) => {
  acc[r.orderId] ??= { id: r.orderId, items: [], total: 0 };
  acc[r.orderId].items.push({ name: r.name, price: r.price });
  acc[r.orderId].total += r.price;
  return acc;
}, {}));
```

**Q10. Coding: remove duplicates.**

```js
const ids = [...new Set(list)];
const users = [...new Map(rows.map(u => [u.id, u])).values()];
```

**Q11. Coding: flatten a nested array.**

Use `arr.flat(Infinity)`, or write it recursively:

```js
const flatten = (a) => a.reduce(
  (out, x) => out.concat(Array.isArray(x) ? flatten(x) : x), []);
```

**Q12. Should you filter in JavaScript or SQL?**

Filter, sort and paginate in the database. Use JavaScript to shape the response.