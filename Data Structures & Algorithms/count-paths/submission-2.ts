class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const memo = Array.from({length: m}, () => Array.from({length: n}, () => -1))

        const dfs =(r: number,c:number) => {
            if(r === m-1 && c === n - 1){
                return 1
            }

            if(memo[r][c] !== -1){
                return memo[r][c]
            }

            let res = 0
            for(let [rP, cP] of [[0, 1], [1,0]]){
                if(r+rP < m && c + cP < n){
                    res += dfs(r + rP, c + cP)
                }
            }

            return memo[r][c] = res
        }

        return dfs(0, 0)
    }
}
