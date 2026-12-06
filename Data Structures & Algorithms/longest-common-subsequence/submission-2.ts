class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const memo = Array.from({ length: text1.length }, () =>
            Array.from({ length: text2.length }, () => -1),
        );

        const dfs = (txtIdx1: number, txtIdx2: number) => {
            if (txtIdx1 === text1.length || txtIdx2 === text2.length) {
                return 0;
            }

            if (memo[txtIdx1][txtIdx2] !== -1) {
                return memo[txtIdx1][txtIdx2];
            }

            if (text1[txtIdx1] === text2[txtIdx2]) {
                return (memo[txtIdx1][txtIdx2] = 1 + dfs(txtIdx1 + 1, txtIdx2 + 1));
            }

            return (memo[txtIdx1][txtIdx2] = Math.max(
                dfs(txtIdx1 + 1, txtIdx2),
                dfs(txtIdx1, txtIdx2 + 1),
            ));
        };

        return dfs(0, 0);
    }
}
