class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a, b) => a + b, 0)
        if(total % 2 !== 0 ) return false

        const target = total / 2


        const memo = Array.from({length: nums.length}, () => Array.from({length: target}, () => undefined))

        const dfs = (index: number, remaining: number) => {
            if(remaining === 0){
                return true
            }
            if(index >= nums.length){
                return false
            }

            if(memo[index][remaining] !== undefined){
                return memo[index][remaining]
            }

            return memo[index][remaining] = (dfs(index + 1, remaining) || dfs(index + 1, remaining - nums[index]))
        }

        return dfs(0, target)

    }
}
