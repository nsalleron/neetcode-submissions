class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1: string, word2: string): number {
        const memo = Array.from({ length: word1.length + 1 }, () =>
            Array.from({ length: word2.length + 1}, () => -1),
        );

        const dfs = (idxW1: number, idxW2: number) => {
            if (idxW1 === word1.length && idxW2 === word2.length) {
                return 0;
            }
            if (idxW2 === word2.length) {
                return word1.length - idxW1;
            }
            if (idxW1 === word1.length) {
                return word2.length - idxW2;
            }
            if (memo[idxW1][idxW2] !== -1) {
                return memo[idxW1][idxW2];
            }

            if (word1[idxW1] === word2[idxW2]) {
                return (memo[idxW1][idxW2] = dfs(idxW1 + 1, idxW2 + 1));
            } else {
                return (memo[idxW1][idxW2] =
                    1 +
                    Math.min(
                        dfs(idxW1 + 1, idxW2), // delete
                        dfs(idxW1, idxW2 + 1), // insert
                        dfs(idxW1 + 1, idxW2 + 1), //replace
                    ));
            }
        };

        return dfs(0, 0);
    }
}
