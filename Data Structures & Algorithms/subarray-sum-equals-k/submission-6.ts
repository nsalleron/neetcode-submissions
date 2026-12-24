class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums: number[], k: number): number {
        const map = new Map()
        map.set(0, 1)
        let currentSum = 0
        let count = 0
        for(let sum of nums){
            currentSum += sum
            const diff = currentSum - k
            count += (map.get(diff) || 0)
            map.set(currentSum, (map.get(currentSum) || 0) + 1)
        }
        return count

    }
}
