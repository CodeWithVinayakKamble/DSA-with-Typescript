// #### 1. Core Purpose of Map

// If a Set is a guest checklist("Is 'a' on the list?"), ====> a Map is a numbered locker room(Key ➡️ Value pairs)!

// Every key opens a locker holding any value you want—a count, an array index, or an object—and looking up map.get(key) jumps straight to that locker in O(1) instant time.


// ===================================================== //

// Create (tell TS: Key is string, Value is number)
const scores = new Map()

// 1. Insert or Update (.set)
scores.set("Alice", 90);
scores.set("Alice", 95); // Overwrites Alice to 95
scores.set("vinde",100)
scores.set("tunde",100)

console.log(scores); // Map(2) { 'Alice' => 95, 'vinde' => 100 }

// 2. Read (.get) — returns number | undefined!
console.log(scores.get("Alice")); // 95
console.log(scores.get("Bob"));   // undefined (tip: use `?? 0` for counters!)

// 3. Check & Remove (.has / .delete)
scores.has("Alice");    // true
scores.delete("Alice"); // removes Alice

// 4. Count entries (.size — NOT .length!)
scores.size;

// 5. Loop cleanly over [key, value] pairs
for (const [name, score] of scores) {
    console.log(name, score);
}


// 6. simple tech to create table
const hashTable = new Map();
const str = "Vinayakkamble";

for (const char of str) {
    hashTable.set(char, (hashTable.get(char) ?? 0) + 1)
}
