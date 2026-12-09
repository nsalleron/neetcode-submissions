class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a,b) => a + b)
        if(total % 2 !== 0) return false
        const target = total / 2

        const memo = Array.from({length: nums.length}, () => Array.from({length: target + 1}, () => undefined))

        const dfs = (index, target) => {
            if(target === 0){
                return true
            }
            if(index >= nums.length){
                return false
            }

            if(memo[index][target] !== undefined){
                return memo[index][target]
            }

            memo[index][target] = (dfs(index + 1, target) || dfs(index + 1, target - nums[index]))

            return memo[index][target]
        }

        return dfs(0, target)

    }
}
