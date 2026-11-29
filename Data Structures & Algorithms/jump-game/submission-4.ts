class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        const memo = {}
        const dfs = (index: number) => {
            if(memo[index] !== undefined) {
                return memo[index]
            }
            if(index >= nums.length - 1){
                return true
            }
            if(nums[index] === 0) {
                return false
            }

            for(let i = index + 1; i <= index + nums[index]; i++){ //pb index
                if(dfs(i)){
                    return memo[index] = true
                }
            }

            return memo[index] = false
        }

        return dfs(0)
    }
}
