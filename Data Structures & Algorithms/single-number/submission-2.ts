class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums: number[]): number {
        return nums.reduce((a, b) => a ^ b)
    }
}
