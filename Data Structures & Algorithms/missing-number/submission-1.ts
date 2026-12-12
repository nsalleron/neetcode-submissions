class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        nums.sort((a, b) => a - b)
        for(let i = 0; i < nums.length; i++){
            if((nums[i] ^i) != 0){
                return i
            }
        }
        return nums.length
    }
}
