# DSA Time and Space complecity

- Big-O(N)
  - **N** is just the **size of your input** (nums.length—say 10 items vs 1,000,000 items).
  - **Big-O** - It simply asks: **"When N grows huge, how fast do the steps (Time) and extra memory (Space) grow?"**

## 1. Time Complexity ("How many steps does my code run?")

- **O(1) — Constant Time (Instant!)**:
  - No matter if **N is 10 or 10,000,000**, **it takes the same tiny fixed number of steps** (like seen.has(num) or finding [1, 1, ...] at index 1 and returning right away!).

- **O(N) — Linear Time (1 Single Pass)**: In the worst case (no duplicates), your for loop checks each element once.
  - 10 items ➡️ 10 steps
  - 1,000,000 items ➡️ 1,000,000 steps - (Fast and usually the goal!)

### wrost case scenario
- **O(N^2) — Quadratic Time (Nested Loops — Slow!)**: If you used a for loop inside another for loop to compare every pair:
  - 100,000 items ➡️ 100,000 × 100,000 = 10,000,000,000 steps! (Freezes / Time Limit Exceeded!)

---

## 2. Space Complexity ("How much EXTRA RAM do I use?")
> (Ignore the input nums itself—Space Complexity only counts new memory your function allocates.)

- **O(1) Space**: Only a few single variables (let i = 0). Memory never grows even if N is 1,000,000.
- **O(N) Space**: In Contains Duplicate, you created const seen = new Set(). If all N numbers are unique, that Set stores all **N numbers in RAM—so extra memory grows 1-for-1 with N**!