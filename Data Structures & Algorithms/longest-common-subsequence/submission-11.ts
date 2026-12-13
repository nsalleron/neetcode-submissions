class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const memo = Array.from({length: text1.length + 1}, () => Array.from({length: text2.length + 1}, () => -1))

        const dfs = (idx1: number, idx2: number) => {
            if(idx1 >= text1.length || idx2 >= text2.length){
                return 0
            }
            if(memo[idx1][idx2] !== -1){
                return memo[idx1][idx2]
            }

            if (text1[idx1] === text2[idx2]) {
                return memo[idx1][idx2] = dfs(idx1 + 1, idx2 + 1) + 1
            } else {
                return memo[idx1][idx2] = Math.max(dfs(idx1 + 1, idx2), dfs(idx1 , idx2 + 1)) 
            }
        };

        return dfs(0, 0);
    }
}
