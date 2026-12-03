class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let currentMax = 0
        let max = Number.MIN_SAFE_INTEGER
        for( let num of nums){
            currentMax = Math.max(currentMax, 0) + num
            max = Math.max(max, currentMax)
        }

        return max
    }
}
