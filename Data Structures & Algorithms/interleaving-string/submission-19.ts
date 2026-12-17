class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        if (s1.length + s2.length !== s3.length) return false;

        const dp = Array.from({ length: s1.length + 1 }, () =>
            Array.from({ length: s2.length + 1 }, () => false),
        );
        dp[s1.length][s2.length] = true;

        for (let i = s1.length; i >= 0; i--) {
            for (let j = s2.length; j >= 0; j--) {
                if(i === s1.length && j === s2.length) continue
                const currentIndex = i + j;
                let res = false;
                if (i < s1.length && s1[i] === s3[currentIndex]) {
                    res = dp[i + 1][j];
                }
                if (!res && j < s2.length && s2[j] === s3[currentIndex]) {
                    res = dp[i][j + 1];
                }
                dp[i][j] = res
            }
        }

        return dp[0][0]

        // const memo = Array.from({ length: s1.length + 1 }, () =>
        //     Array.from({ length: s2.length + 1 }, () => undefined),
        // );
        // const dfs = (idx1: number, idx2: number) => {
        //     const currentIndex = idx1 + idx2;

        //     if (currentIndex >= s3.length) {
        //         return currentIndex === s3.length;
        //     }

        //     if (memo[idx1][idx2] !== undefined) {
        //         return memo[idx1][idx2];
        //     }

        //     let res = false;
        //     if (idx1 < s1.length && s1[idx1] === s3[currentIndex]) {
        //         res = dfs(idx1 + 1, idx2);
        //     }
        //     if (!res && idx2 < s2.length && s2[idx2] === s3[currentIndex]) {
        //         res = dfs(idx1, idx2 + 1);
        //     }
        //     return (memo[idx1][idx2] = res);
        // };

        // return dfs(0, 0);
    }
}
