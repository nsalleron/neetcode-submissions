class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s: string, t: string): number {
        const memo = Array.from({ length: s.length + 1 }, () =>
            Array.from({ length: t.length + 1 }, () => -1),
        );

        const dfs = (sIdx: number, tIdx: number) => {
            if (sIdx === s.length && tIdx === t.length) {
                return 1;
            }
            if (sIdx > s.length) {
                return 0;
            }
            if(memo[sIdx][tIdx] !== -1){
                return memo[sIdx][tIdx]
            }

            let res = dfs(sIdx + 1, tIdx);
            if (s[sIdx] === t[tIdx]) {
                res += dfs(sIdx + 1, tIdx + 1);
            }

            return memo[sIdx][tIdx] = res;
        };

        return dfs(0, 0);
    }
}
