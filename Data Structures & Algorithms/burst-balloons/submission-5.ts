class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        const paddedNums = [1, ...nums, 1];

        const dp = Array.from({ length: nums.length + 2 }, () =>
            Array.from({ length: nums.length + 2 }, () => 0),
        );

        for (let l = nums.length; l >= 1; l--) {
            for (let r = l; r <= nums.length; r++) {
                let res = 0;
                for (let i = l; i <= r; i++) {
                    let popped = paddedNums[l - 1] * paddedNums[i] * paddedNums[r + 1];
                    res = Math.max(res, popped + dp[l][i - 1] + dp[i + 1][r]);
                }
                dp[l][r] = res;
            }
        }

        return dp[1][nums.length];

        // const memo = Array.from({length: nums.length + 2},  () => Array.from({length: nums.length + 2}, () => -1))

        // const dfs = (l: number, r: number) => {
        //     if(l > r){
        //         return 0
        //     }
        //     if(memo[l][r] !== -1){
        //         return memo[l][r]
        //     }

        //     let res = 0
        //     for(let i = l; i <= r; i++){
        //         let popped = paddedNums[l - 1] * paddedNums[i] * paddedNums[r + 1]
        //         res = Math.max(res, popped + dfs(l, i - 1) + dfs(i + 1, r))
        //     }

        //     return memo[l][r] = res
        // }

        // return dfs(1, paddedNums.length - 2)
    }
}
