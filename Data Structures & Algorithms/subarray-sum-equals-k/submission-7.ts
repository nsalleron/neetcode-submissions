class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums: number[], k: number): number {
        let currentSum = 0;
        let map = new Map();
        map.set(0, 1)
        
        let res = 0;
        for (let num of nums) {
            currentSum += num;
            const diff = currentSum - k;

            if (map.has(diff)) res += map.get(diff);
            map.set(currentSum, (map.get(currentSum) || 0) + 1);
        }

        return res;
    }
}
