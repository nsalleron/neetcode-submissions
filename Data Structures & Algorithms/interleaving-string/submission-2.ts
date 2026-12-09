class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        if (s1.length + s2.length !== s3.length) return false;

        const memo = Array.from({ length: s1.length + 1 }, () => Array.from({ length: s2.length + 1}, () => undefined));
        
        const dfs = (i: number, j: number, k: number) => {
            if (k === s3.length) {
                return i === s1.length && j === s2.length;
            }

            if(memo[i][j] !== undefined){
                return memo[i][j]
            }

            let res = false
            if (i < s1.length && s1[i] === s3[k]) {
                res = dfs(i + 1, j, k + 1)
            }

            if (!res && j < s2.length && s2[j] === s3[k]) {
                res = dfs(i, j + 1, k + 1)
            }

            
            return memo[i][j] = res
        };

        return dfs(0, 0, 0);
    }
}
