class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        const paddedNums = [1, ...nums, 1]

        const memo = Array.from({length: paddedNums.length}, () => Array.from({length: paddedNums.length  }, () => undefined))

        const dfs = (l: number, r: number) => {
            if(l > r){
                return 0
            }
            if(memo[l][r] !== undefined){
                return memo[l][r]
            }
            let max = 0
            for(let i = l; i <= r; i++){
                const coins = paddedNums[l-1] * paddedNums[i] * paddedNums[r+1]
                const total = coins + dfs(l, i-1) + dfs(i+1, r)
                max = Math.max(max, total)
            }
            
            return memo[l][r] = max
        }

        return dfs(1, paddedNums.length - 2)
    }
}
