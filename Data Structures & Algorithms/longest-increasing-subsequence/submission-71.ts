class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const memo = Array.from({length: nums.length}, () => Array.from({length: nums.length + 1}))
        
        const dfs = (index: number, prevIdx: number) => {
            if(index >= nums.length){
                return 0
            }

            if(memo[index][prevIdx + 1] !== undefined){
                return memo[index][prevIdx + 1]
            }
            
            let res = dfs(index + 1, prevIdx)

            if(prevIdx === -1 || nums[index] > nums[prevIdx]){
                res = Math.max(res, 1 + dfs(index + 1, index))
            }

            return memo[index][prevIdx + 1] = res
        }

        const t = dfs(0, -1)
        //console.log(memo)

        return t
    }
}
