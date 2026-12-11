class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1: string, word2: string): number {
        const memo = Array.from({ length: word1.length + 1 }, () => Array.from({length: word2.length + 1})
        );

        const dfs = (index1: number, index2: number) => {
            if (index1 === word1.length) {
                return word2.length - index2
            }
            if (index2 === word2.length) {
                return word1.length - index1
            }

            if(memo[index1][index2] !== undefined){
                return memo[index1][index2]
            }


            if(word1[index1] === word2[index2]){
                return memo[index1][index2] = dfs(index1 + 1, index2 + 1)
            } else { 
                return memo[index1][index2] = 1 + Math.min(
                    dfs(index1 + 1, index2),
                    dfs(index1 + 1, index2 + 1),
                    dfs(index1, index2 + 1)
                )
            }
        };

        return dfs(0, 0);
    }
}
