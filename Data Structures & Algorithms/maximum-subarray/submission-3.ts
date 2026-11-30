class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        if(nums.length === 1 ) return nums[0]

        let currentSum = 0
        let totalSum = -Infinity

        for(let c of nums){
            currentSum = Math.max(currentSum, 0)
            currentSum += c
            totalSum = Math.max(currentSum, totalSum)    
        }

        return totalSum
    }
}
