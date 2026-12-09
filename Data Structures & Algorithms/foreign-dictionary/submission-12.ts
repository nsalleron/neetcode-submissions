class Solution {
    /**
     * @param {string[]} words
     * @returns {string}
     */
    foreignDictionary(words: string[]): string {
        const adj = {};

        for (const word of words) {
            for (const char of word) {
                if (!adj[char]) {
                    adj[char] = new Set();
                }
            }
        }

        for (let i = 0; i < words.length - 1; i++) {
            const wordA = words[i];
            const wordB = words[i + 1];

            if (wordA.length > wordB.length && wordA.startsWith(wordB)) {
                return "";
            }

            for (let j = 0; j < wordA.length; j++) {
                if (wordA[j] !== wordB[j] && wordB[j] !== undefined) {
                    if (!adj[wordA[j]]) adj[wordA[j]] = new Set();
                    adj[wordA[j]].add(wordB[j]);
                    break;
                }
            }
        }

        console.log({ adj });

        const output = [];
        const visited = new Set();
        const cycle = new Set();
        const dfs = (letter: string) => {
            if (visited.has(letter)) {
                return true;
            }
            if (cycle.has(letter)) {
                return false;
            }

            cycle.add(letter);

            for (let l of adj[letter] ?? []) {
                if (!dfs(l)) {
                    return false;
                }
            }

            visited.add(letter);
            cycle.delete(letter);
            output.push(letter);

            return true;
        };
        for (const c in adj) {
            if (!dfs(c)) {
                return "";
            }
        }

        return output.reverse().join("");
    }
}
