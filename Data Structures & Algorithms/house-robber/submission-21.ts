class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {

        const memo = Array.from({length: nums.length}, () => -1)

        const dfs = (index: number) => {
            if(index >= nums.length){
                return 0
            }

            if(memo[index] !== -1){
                return memo[index]
            }

            return memo[index] = Math.max(dfs(index + 1), dfs(index + 2) + nums[index])
        }

        return dfs(0)
    }
}
