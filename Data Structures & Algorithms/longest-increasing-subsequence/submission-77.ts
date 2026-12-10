class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const memo = Array.from({length: nums.length}, () => Array.from({length: nums.length}, () => undefined))

        const dfs = (index: number, prevIndex: number) => {
            if(index >= nums.length){
                return 0
            }

            if(memo[index][prevIndex] !== undefined){
                return memo[index][prevIndex]
            }

            let res = dfs(index + 1, prevIndex)
            
            if(prevIndex === -1 || nums[prevIndex] < nums[index]){
                res = Math.max(res, dfs(index + 1, index ) + 1 )
            }

            return memo[index][prevIndex] = res
        }

        return dfs(0, -1)

    }
}
   