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
 
        for (let i = s.length - 1; i >= 0; i--) {
            for (let j = t.length - 1; j >= 0; j--) {
                let res = dp[i + 1][j];
                if (s[i] === t[j]) {
                    res += dp[i + 1][j + 1];
                }
                dp[i][j] = res
            }
        }

        return dp[0][0]

        // const memo = Array.from({ length: s.length + 1 }, () =>
        //     Array.from({ length: t.length + 1 }, () => -1),
        // );
        // const dfs = (idxS: number, idxT: number) => {
        //     if (idxS === s.length && idxT === t.length) {
        //         return 1;
        //     }
        //     if (idxS >= s.length) {
        //         return 0;
        //     }

        //     if (memo[idxS][idxT] !== -1) {
        //         return memo[idxS][idxT];
        //     }

        //     let res = dfs(idxS + 1, idxT);
        //     if (s[idxS] === t[idxT]) {
        //         res += dfs(idxS + 1, idxT + 1);
        //     }

        //     return (memo[idxS][idxT] = res);
        // };

        // return dfs(0, 0);
    }
}
