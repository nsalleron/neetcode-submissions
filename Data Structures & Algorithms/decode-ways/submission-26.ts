class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s: string): number {

        const dp = Array.from({length: s.length + 1}, () => 0)
        dp[s.length] = 1

        for(let i = s.length - 1; i >= 0; i--){
            if(s[i] === '0'){
                dp[i] = 0
                continue
            }

            let res = dp[i + 1]
            if(i + 1 < s.length && s[i] === '1' || s[i] === '2' && s[i + 1] <= '6'){
                res += dp[i + 2]
            }

            dp[i] = res
        }

        return dp[0]







        // let memo = {}

        // const dfs = (index: number) => {
        //     if(index >= s.length){
        //         return 1
        //     }

        //     if(s[index] === '0'){
        //         return 0
        //     }

        //     if(memo[index] !== undefined){
        //         return memo[index]
        //     }

        //     let res = dfs(index + 1)

        //     if(index + 1 < s.length && s[index] === '1' || s[index] === '2' && s[index + 1] <= '6'){
        //         res += dfs(index + 2)
        //     }

        //     return memo[index] = res
        // }

        // return dfs(0)
    }
}
