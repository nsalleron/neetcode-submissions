class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const memo = Array.from({length: nums.length}, () => Array.from({length: nums.length + 1}, () => -1))


        const dfs = (index: number, prevIndex: number) => {
            if(index >= nums.length){
                return 0
            }
            if(memo[index][prevIndex + 1] !== -1){
                return memo[index][prevIndex + 1]
            }

            let res = dfs(index + 1, prevIndex)

            if(prevIndex === -1 || nums[index] > nums[prevIndex]){
                res = Math.max(res, 1 + dfs(index + 1, index))
            }

            return memo[index][prevIndex + 1] = res 
        }


        return dfs(0,-1)
     
    }
}
