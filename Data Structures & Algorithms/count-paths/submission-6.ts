class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const memo = Array.from({length: m}, () => Array.from({length: n}, () => -1))

        const dfs =(r: number,c:number) => {
            if (r === m || c === n) return 0
            if(r === m-1 && c === n - 1){
                return 1
            }

            if(memo[r][c] !== -1){
                return memo[r][c]
            }

            return memo[r][c] = dfs(r + 1, c) + dfs(r, c + 1)
        }

        return dfs(0, 0)
    }
}
