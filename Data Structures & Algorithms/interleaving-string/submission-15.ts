class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        if (s1.length + s2.length !== s3.length) return false;

        const memo = Array.from({ length: s1.length + 1 }, () =>
            Array.from<boolean | undefined>({ length: s2.length + 1 }),
        );

        const dfs = (idx1: number, idx2: number) => {
            let idx3 = idx1 + idx2;
            if (idx1 + idx2 === s3.length) {
                return true;
            }
            if (memo[idx1][idx2] !== undefined) {
                return memo[idx1][idx2];
            }

            const take1 = idx1 < s1.length && s1[idx1] === s3[idx3] && dfs(idx1 + 1, idx2);
            const take2 =
                !take1 && idx2 < s2.length && s2[idx2] === s3[idx3] && dfs(idx1, idx2 + 1);
            return (memo[idx1][idx2] = take1 || take2);
        };

        return dfs(0, 0);
    }
}
