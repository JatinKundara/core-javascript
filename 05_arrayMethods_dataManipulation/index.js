/*
JavaScript array and object manipulation relies on built-in transformation methods (map, filter, reduce) and immutable operators (spread syntax, Object utilities) to reshape data cleanly without unintended side effects.
*/ 

/*
1. Essential Array Methods for Data Manipulation

For modern JavaScript development, prefer non-mutating methods that return a new array rather than altering the original.


Method	                    Purpose	                                  Return Value	                      Mutates Original?

map()	                      Transforms every element	                New array (same length)	            No
filter()	                  Keeps elements matching a condition	      New array (subset)	                No
reduce()	                  Aggregates values into a single output	  Any type (number, object, array)	  No
find()	                    Locates the first matching item	          Single element or undefined	        No
some() / every()	          Tests if some or all items match	        Boolean (true/false)	              No
toSorted() / toSpliced()	  Safely sorts or edits items (ES2023+)	    New modified array	                No

• Adding & Removing Items. Use push() and pop() to modify the end of an array, or shift() and unshift() for the beginning (all four mutate the original array). Use slice() to safely extract a portion without mutation.

• Flattening Nested Arrays. Use flat() to flatten nested sub-arrays, or flatMap() to map and flatten in a single pass.

*/ 


/*
2. Core Object Manipulation Techniques

Objects store data as key-value pairs and are commonly manipulated using static Object methods, destructuring, and the spread operator (...).
• Extracting Keys, Values, and Entries.
	• Object.keys(obj) returns an array of property names.
	• Object.values(obj) returns an array of property values.
	• Object.entries(obj) converts an object into an array of [key, value] pairs, letting you run .map() or .filter() directly on object data.
	• Object.fromEntries(entries) converts [key, value] pairs back into an object.

• Cloning & Merging. Use the spread syntax (const updated = { ...user, role: 'Admin' }) or Object.assign() to shallow-copy objects and overwrite specific properties without mutating the source.
• Dynamic Property Access. Use bracket notation (obj[dynamicKey]) rather than dot notation when reading or setting keys stored in variables.
• Removing Properties. Use destructuring with the rest operator (const { password, ...safeUser } = user) to omit keys cleanly instead of mutating with the delete operator.
*/ 


/*
3. Combining Arrays & Objects (Real-World Patterns)

Most real-world data manipulation involves arrays of objects (such as API responses). You can chain these techniques together:
*/ 

const users = [
  { id: 1, name: 'Aarav', active: true, score: 85 },
  { id: 2, name: 'Priya', active: false, score: 92 },
  { id: 3, name: 'Rohan', active: true, score: 78 }
];

// 1. Filter & Transform: Get names of active users with updated scores
const activeBoosted = users
  .filter(user => user.active)
  .map(user => ({ ...user, score: user.score + 5 }));

// 2. Index by Key: Convert an array of objects into a lookup dictionary
const usersById = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});
