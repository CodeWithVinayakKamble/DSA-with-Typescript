// # Contains Duplicate

// My approch

// const hashMap = nums.reduce((acc, curr) => {
//     acc[curr] = (acc[curr] || 0) + 1
//     return acc
// }, {})

// for (const value of Object.values(hashMap)) {
//     if (value > 1) return true
//      return false
// }
//
// 


// guide thought me
const hasDuplicate = (nums: number[] = []): boolean => {
  const hashNumSet = new Set<number>();
  for (const num of nums) {
    if (hashNumSet.has(num)) return true;
    hashNumSet.add(num);
  }

  return false;
};

console.log(hasDuplicate([1, 2, 3, 3]));
