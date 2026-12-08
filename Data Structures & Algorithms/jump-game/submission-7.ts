class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let canJoin = false

        let end = nums.length - 1
        for(let i = nums.length -1; i >= 0; i--){
            if(i - 1 + nums[i - 1] >= end){
                end = i - 1
            }
        }

        return end === 0

    }
}
