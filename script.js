// Step 2: let / const
const user = {
  name: "Angel Shaine",
  age: 19
};

// Step 5: Destructuring
const { name, age } = user;

// Step 5: Default parameter + Step 3: Arrow function + Step 4: Template literals
const introduce = (name = "Guest", age = 0) => {
  return `My name is ${name} and I am ${age} years old.`;
};

// Step 5: Spread operator (copy object)
const newUser = { ...user, country: "Philippines" };

// Step 5: Spread operator (array example)
const nums1 = [1, 2];
const nums2 = [3, 4];
const combined = [...nums1, ...nums2];

// Output
console.log(introduce(name, age));
console.log(newUser);
console.log(combined);