class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s: string, wordDict: string[]): boolean {
        const wordSet = new Set(wordDict);
        const maxLen = Math.max(...wordDict.map((w) => w.length));
        const dp = new Array(s.length + 1).fill(false);
        dp[s.length] = true;

        for (let i = s.length - 1; i >= 0; i--) {
            for (let len = 1; len <= maxLen && i + len <= s.length; len++) {
                if (dp[i + len] && wordSet.has(s.slice(i, i + len))) {
                    dp[i] = true;
                    break;
                }
            }
        }

        return dp[0];
    }
}
