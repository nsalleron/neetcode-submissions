class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const dp = Array.from({length: text1.length + 1}, () => Array.from({length: text2.length + 1}, () => 0))

        for(let i = text1.length - 1; i >= 0; i--){
            for(let j = text2.length - 1; j >= 0; j--){
                let res = Math.max(dp[i + 1][j], dp[i][j+1])
                if(text1[i] === text2[j]){
                    res = Math.max(res, 1 + dp[i + 1][j + 1])
                } 
                dp[i][j] = res
            }
        }

        return dp[0][0]




        // const memo = Array.from({length: text1.length + 1}, () => Array.from({length: text2.length + 1}, () => -1))
        // const dfs = (idx1: number, idx2: number) => {
        //     if(idx1 === text1.length || idx2 === text2.length){
        //         return 0
        //     }
        //     if(memo[idx1][idx2] !== -1){
        //         return memo[idx1][idx2]
        //     }

        //     let res = Math.max(dfs(idx1 + 1, idx2), dfs(idx1, idx2 + 1))
        //     if(text1[idx1] === text2[idx2]){
        //         res = Math.max(res, 1 + dfs(idx1 + 1, idx2 + 1))
        //     } 

        //     return memo[idx1][idx2] = res
            
        // }

        // return dfs(0,0)
    }
}
