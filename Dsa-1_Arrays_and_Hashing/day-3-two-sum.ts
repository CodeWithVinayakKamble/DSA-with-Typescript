const twoSum = (nums: number[], target: number): number[] => {
  const hashMap = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const diffrence = target - nums[i];
    const diffreIndex = hashMap.get(diffrence);
    if (diffreIndex !== undefined) {
      return [diffreIndex, i];
    }
    hashMap.set(nums[i], i);
  }
  return [];
};
