class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s: string, t: string): number {
        const memo = Array.from(
            { length: s.length + 1 },
            () => Array.from({ length: t.length + 1 }, () => -1),
        );

        const dfs = (idxS: number, idxT: number) => {
            if (idxT >= t.length && idxS >= s.length) {
                return 1;
            }
            if (idxS >= s.length) {
                return 0;
            }

            if (memo[idxS][idxT] !== -1) {
                return memo[idxS][idxT];
            }

            let res = dfs(idxS + 1, idxT);
            if (s[idxS] === t[idxT]) {
                res += dfs(idxS + 1, idxT + 1);
            }

            return (memo[idxS][idxT] = res);
        };

        return dfs(0, 0);
    }
}
