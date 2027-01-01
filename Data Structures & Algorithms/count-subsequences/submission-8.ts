class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s: string, t: string): number {
        const dp = Array.from({ length: s.length + 1 }, () =>
            Array.from({ length: t.length + 1 }, () => 0),
        );

        for(let i = 0; i <= s.length; i++){
            dp[i][t.length] = 1;
        }

        for (let sIdx = s.length - 1; sIdx >= 0; sIdx--) {
            for (let tIdx = t.length - 1; tIdx >= 0; tIdx--) {
                let res = dp[sIdx + 1][tIdx];
                if (s[sIdx] === t[tIdx]) {
                    res += dp[sIdx + 1][tIdx + 1];
                }

                dp[sIdx][tIdx] = res;
            }
        }

        return dp[0][0];
    }
}
