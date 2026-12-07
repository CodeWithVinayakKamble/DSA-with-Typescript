// What is a Set ? (vs. an Array)

// Array [1, 2, 2, 3]: Allows duplicates; .includes(3) has to scan item by item (O(N))

// Set new Set([1, 2, 2, 3]): "*"Automatically rejects duplicates"*" (only keeps unique values { 1, 2, 3 }) AND checks .has(3) via Hashing in O(1) instant time!

// not only numbers preventing any kind stuff getting duplicate itself weather its string or num
const numList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9,];
const hashSet = new Set([...numList])

console.log(numList); // 18 length , included duplicates
console.log(hashSet); // Set(9) { 1, 2, 3, 4, 5, 6, 7, 8, 9 }


// ============================================================== //

// 1. Create (empty OR straight from an array to remove duplicates!)
const seen = new Set();

// 2. Add a value (.add) — adding duplicates is safely ignored
seen.add(10);
seen.add(10); // Still only one 10 inside!

// 3. Check if present (.has) — O(1) instant!
seen.has(10); // true
seen.has(99); // false

// 4. Delete a value (.delete) & Check count (.size — NOT .length!)
seen.delete(10); // removes 10
seen.size;       // 0

// 5. Loop
for (const num of hashSet) {
    console.log(num);
}

// Array to Set // Set to Array
let dummyArray = [1, 2, 2, 3, 3, 4]
const arrayToSet = new Set([...dummyArray])

const setToArray = [...arrayToSet]

console.log("Array :", dummyArray)
console.log("Set : ", arrayToSet);
console.log("SetToArray : ", setToArray);
