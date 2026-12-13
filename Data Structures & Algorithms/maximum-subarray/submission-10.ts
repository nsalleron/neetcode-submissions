class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let currentMax = 0
        let max = nums[0]

        for(let i = 0; i < nums.length; i++){

            if(currentMax < 0){
                currentMax = 0
            }
            currentMax += nums[i]
            max = Math.max(max, currentMax)
        }

        return max
    }
}
