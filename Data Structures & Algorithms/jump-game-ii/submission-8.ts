class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums: number[]): number {
        if(nums.length === 1) return 0

        const memo = {}
        const dfs = (index: number) => {
            if(memo[index] !== undefined){
                return memo[index]
            }
            if(index >= nums.length - 1){
                return 0
            }

            if(nums[index] === 0){
                return Number.MAX_SAFE_INTEGER
            }

            let res = Number.MAX_SAFE_INTEGER
            for(let i = index + 1; i <= Math.min(nums.length - 1, index + nums[index]); i++){
                res = Math.min(res, dfs(i) + 1)
            }

            return memo[index] = res
        }

        return dfs(0)
    }
}
