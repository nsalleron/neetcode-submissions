class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let goal = nums.length - 1


        for(let i = nums.length - 2; i >= 0; i-- ){
            let candidate = nums[i]
            let dist = goal - i
            if(candidate >= dist){
                goal = i
            }
        }

        return goal === 0
    }
}
