const { hash } = require("node:crypto");

// 1. Object.entries() - (Recommended for Key-Value Pairs)
const user = { name: "Alex", role: "admin", active: true };

for (const [key, value] of Object.entries(user)) {
    console.log(`${key}: ${value}`);
}

// 2. Object.keys() and Object.values()
// ## Keys only
for (const key of Object.keys(user)) {
    console.log(key); // "name", "role", "active"
}

// ## Values only
for (const value of Object.values(user)) {
    console.log(value); // "name", "role", "active"
}

// Hash set
const hashSet = new Set() // - who never stores duplicate