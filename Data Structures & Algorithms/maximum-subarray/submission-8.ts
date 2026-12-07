class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let res = nums[0]
        let current = 0
        for(let num of nums){
            if(current < 0){
                current = 0
            }

            current += num
            res = Math.max(res, current) 
        }

        return res
    }
}
