class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        // const memo = {}

        // const dfs = (index: number, previous: number) => {
        //     if(index === nums.length){
        //         return 0
        //     }

        //     const key = `${index},${previous}`
        //     if(memo[key] !== undefined){
        //         return memo[key]
        //     }

        //     let res = 0
        //     for(let i = index; i < nums.length; i++){
        //         if(nums[i] > previous){
        //             res = Math.max(res, 1 + dfs(i + 1, nums[i]))
        //         }
        //     }

            

        //     return memo[key] = res
        // }

        // const t = dfs(0, Number.MIN_SAFE_INTEGER)

        const dp = Array.from({length: nums.length}, () => 1)
        for(let i = nums.length - 1; i >= 0; i--){
            for(let j = i + 1; j < nums.length; j++)
                if(nums[i] < nums[j]){
                    dp[i] = Math.max(dp[i], 1 + dp[j])
                }
        }

        console.log({dp})

        return Math.max(...dp);


    }
}
