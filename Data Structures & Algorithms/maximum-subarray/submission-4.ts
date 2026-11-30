class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let currentSum = 0
        let totalSum = nums[0]

        for(let c of nums){
            currentSum = Math.max(currentSum, 0)
            currentSum += c
            totalSum = Math.max(currentSum, totalSum)    
        }

        return totalSum
    }
}
