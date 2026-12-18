class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1: string, word2: string): number {

        const memo = Array.from({length: word1.length + 1}, () => Array.from({length: word2.length + 1}, () => -1))
        const dfs = (idx1: number, idx2: number) => {
            if (idx1 === word1.length) {
                return word2.length - idx2
            }
            if (idx2 === word2.length) {
                return word1.length - idx1
            }
            if(memo[idx1][idx2] !== -1){
                return memo[idx1][idx2] 
            }

            if (word1[idx1] === word2[idx2]) {
                return memo[idx1][idx2] = dfs(idx1 + 1, idx2 + 1);
            } else {
                return memo[idx1][idx2] = (
                    1 + Math.min(dfs(idx1 + 1, idx2), dfs(idx1 + 1, idx2 + 1), dfs(idx1, idx2 + 1))
                );
            }
        };

        return dfs(0, 0);
    }
}
