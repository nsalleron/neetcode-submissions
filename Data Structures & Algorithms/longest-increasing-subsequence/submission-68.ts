class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const memo = Array.from({length: nums.length}, () => { return {} })
        const dfs = (index: number, previous: number) => {
            if(index >= nums.length){
                return 0
            }

            if(memo[index][previous] !== undefined){
                return memo[index][previous]
            }
            
            let res = dfs(index + 1, previous)

            if(nums[index] > previous){
                res = Math.max(res, 1 + dfs(index + 1, Math.max(previous, nums[index])))
            }

            return memo[index][previous] = res
        }

        const t = dfs(0, -Infinity)
        //console.log(memo)

        return t
    }
}
