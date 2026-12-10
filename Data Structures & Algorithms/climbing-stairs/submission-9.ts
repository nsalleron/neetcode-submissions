class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        const memo = Array.from({length: n}, () => undefined)
        const dfs = (n: number) => {
            if(n < 0){
                return 0
            }
            if(n === 0){
                return 1
            }

            if(memo[n] !== undefined){
                return memo[n]
            }

            return memo[n] = (dfs(n-1) + dfs(n - 2))
        }

        return dfs(n)
    }
}
