class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s: string, wordDict: string[]): boolean {
        const dp = Array.from({length: s.length + 1}, () => false)
        dp[s.length] = true

        for(let i = s.length - 1; i >=0 ; i--){
            for(let w of wordDict){
                if(s.slice(i, i + w.length) === w){
                    if(dp[i + w.length]){
                        dp[i] = true
                    }
                }
            }
        }

        return dp[0]

        // const memo = Array.from({length: s.length + 1}, () => undefined)

        // const dfs = (idxS: number) => {

        //     if(idxS === s.length){
        //         return true
        //     }
        //     if(memo[idxS] !== undefined){
        //         return memo[idxS]
        //     }

        //     for(let w of wordDict){
        //         if(s.slice(idxS, idxS + w.length) === w){
        //             if(dfs(idxS + w.length)){
        //                 let res = true
        //                 return memo[idxS] = res
        //             }
        //         }
        //     }

        //     return memo[idxS] = false

        // }

        // return dfs(0)
    }
}
