class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s: string, wordDict: string[]): boolean {
        const dp = Array.from({length: s.length + 1}, () => false)
        dp[0] = true
        for(let i = 0; i <= s.length; i++){
            if(!dp[i]) continue
            for(let w of wordDict){
                if(i + w.length <= s.length && s.slice(i, i + w.length) === w){
                    dp[i + w.length] = true
                }
            }
        }
        return dp[dp.length - 1 ]
    }
}
