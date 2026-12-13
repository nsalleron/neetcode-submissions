class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let n = nums.length
        let xorr = n
        for(let i = 0; i < n; i++){
            xorr = xorr ^ i ^ nums[i]
        }
        return xorr
    }
}
