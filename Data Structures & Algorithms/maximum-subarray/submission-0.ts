class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let maxSum = nums[0]
        let currentSum = 0

        for(let n of nums){
            currentSum = Math.max(currentSum, 0)
            currentSum += n
            maxSum = Math.max(currentSum, maxSum)
        }

        return maxSum
    }
}
