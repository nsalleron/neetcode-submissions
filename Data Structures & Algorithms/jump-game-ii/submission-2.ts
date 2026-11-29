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
            if(index === nums.length - 1){
                return 1
            }

            if(nums[index] === 0){
                return Number.MAX_SAFE_INTEGER// Impossible
            }

            let res = Number.MAX_SAFE_INTEGER
            for(let i = index + 1; i <= index + nums[index]; i++){
                res = Math.min(res,dfs(i))
            }

            return memo[index] = (index === 0 ? res : res + 1)
        }

        return dfs(0)
    }
}
