class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const total = nums.reduce((a, b) => a + b, 0)
        const memo = Array.from({length: nums.length}, () => Array.from({length: 2 * total + 1}, () => undefined))

        const dfs = (index: number, currentSum: number) => {
            if(target === currentSum && index === nums.length){
                return 1
            }
            if(index >= nums.length){
                return 0
            }

            if(memo[index][currentSum + total] !== undefined){
                return memo[index][currentSum + total]
            }

            return memo[index][currentSum + total] = dfs(index + 1, currentSum + nums[index]) + dfs(index + 1, currentSum - nums[index])
        }

        return dfs(0, 0)
    }
}
