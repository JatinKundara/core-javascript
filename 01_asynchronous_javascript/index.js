/*
Asynchronous JavaScript enables non-blocking, concurrent execution on a single-threaded engine by offloading time-consuming operations (like network requests, timers, and file I/O) to browser Web APIs or Node.js background threads.
*/ 



/*
1. Core Runtime Architecture

Understanding how JavaScript executes async code under the hood is the foundation for every pattern:
• Call Stack. A LIFO (Last-In, First-Out) structure tracking synchronous function execution on the single main thread.
• Web APIs / Host Environment. Browser or Node.js features (fetch, setTimeout, DOM events, filesystem I/O) that handle background work outside the main thread.
• Microtask Queue. A high-priority FIFO queue for Promise callbacks (.then, .catch, .finally), queueMicrotask(), and MutationObserver.
• Macrotask (Callback) Queue. A standard FIFO queue for timers (setTimeout, setInterval), I/O callbacks, and UI rendering events.
• Event Loop. Continuously checks if the Call Stack is empty; if so, it drains the entire Microtask Queue first before moving one item from the Macrotask Queue onto the Call Stack.
*/ 


/*
2. Core Asynchronous Patterns

Pattern	          Mechanism	                                  Pros	                                Cons

Callbacks	        Functions passed as arguments to run        Simple for single events              Deep nesting ("Callback Hell") and 
                  after an operation finishes.		            (e.g., button clicks).                difficult error propagation

Promises          Objects representing the eventual           Chainable (.then()), centralized      Verbose chaining when passing
                  completion (fulfilled) or failure           error handling (.catch()),            values across multiple steps.
                  (rejected) of an async task.                avoids nesting.

Async / Await     Syntactic sugar over Promises               Highly readable; works with           Easy to accidentally run independent
                  allowing async code to be written           standard try...catch blocks.          tasks sequentially instead of in parallel.
                  in a clean, synchronous-looking style.

*/ 



/*
3. Promise Concurrency & Combinators

When managing multiple Promises simultaneously, JavaScript provides four static combinator methods:
• Promise.all(iterable) Resolves when all promises succeed; rejects immediately if any single promise fails (fail-fast).
• Promise.allSettled(iterable) Waits for all promises to finish regardless of outcome, returning an array of { status, value | reason } objects.
• Promise.race(iterable) Settles (resolves or rejects) as soon as the first promise settles.
• Promise.any(iterable) Resolves as soon as the first promise succeeds; rejects with an AggregateError only if all promises fail.

*/ 



/*
4. Advanced & Modern Async Concepts

• Async Iterators & Generators (for await...of). Allows consuming streams of asynchronous data chunks sequentially (e.g., reading paginated APIs or file streams).
• Cancellation (AbortController & AbortSignal). Standard mechanism to cancel in-flight fetch() requests, event listeners, or custom async operations.
• Timers & Scheduling. setTimeout, setInterval, queueMicrotask (schedules before next render/macrotask), and requestAnimationFrame (syncs updates with browser repaint cycles).
• True Multi-Threading (Web Workers / Worker Threads). Offloads heavy CPU-bound JavaScript computations (like image processing or large prime generation) to a separate OS thread so the main UI thread never freezes.
• Error Handling Pitfalls. Unhandled Promise rejections (unhandledrejection event), mixing try/catch with un-awaited promises, and error-first callbacks ((err, data) => {}) in Node.js.
*/ 