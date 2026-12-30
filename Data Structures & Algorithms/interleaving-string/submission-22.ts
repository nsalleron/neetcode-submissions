class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        if(s3.length !== s1.length + s2.length) return false

        const memo = Array.from({length: s1.length + 1}, () => Array.from({length: s2.length + 1}, () => undefined))

        const dfs = (idx1: number, idx2: number) => {
            if (idx1 + idx2 === s3.length) {
                return true;
            }

            if(memo[idx1][idx2] !== undefined){
                return memo[idx1][idx2]
            }

            let res = false
            if (s1[idx1] === s3[idx1 + idx2] && s2[idx2] === s3[idx1 + idx2]) {
                res = dfs(idx1 + 1, idx2) || dfs(idx1, idx2 + 1);
            } else if (s1[idx1] === s3[idx1 + idx2]) {
                res = dfs(idx1 + 1, idx2)
            } else if (s2[idx2] === s3[idx1 + idx2]) {
                res = dfs(idx1, idx2 + 1);
            } 
                
            return memo[idx1][idx2] = res;
            
        };

        return dfs(0, 0);
    }
}
