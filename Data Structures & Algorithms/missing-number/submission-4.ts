class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let xoor = nums.length
        for(let i = 0; i < nums.length; i++){
            xoor ^= i ^ nums[i]
        }

        return xoor
    }
}
