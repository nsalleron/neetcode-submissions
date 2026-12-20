class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let num = nums.length
        for(let i = 0; i < nums.length; i++){
            num = num ^ i ^ nums[i]
        }

        return num
    }
}
