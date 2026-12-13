class Solution {
    /**
     * @param {string[]} words
     * @returns {string}
     */
    foreignDictionary(words: string[]): string {
        const adj = {};
        for (let w of words) {
            for (let c of w) {
                if (!adj[c]) adj[c] = new Set();
            }
        }

        for (let i = 0; i < words.length; i++) {
            for (let j = i + 1; j < words.length; j++) {
                let wordA = words[i];
                let wordB = words[j];

                if (wordB.length < wordA.length && wordA.startsWith(wordB)) {
                    return "";
                }

                for (let k = 0; k < Math.min(wordA.length, wordB.length); k++) {
                    if (wordA[k] !== wordB[k]) {
                        adj[wordA[k]].add(wordB[k]);
                        break;
                    }
                }
            }
        }

        const output = [];
        const visited = new Set();
        const cycle = new Set();
        const dfs = (c: string) => {
            if (visited.has(c)) {
                return true;
            }

            if (cycle.has(c)) {
                return false;
            }

            cycle.add(c);

            for (let nei of adj[c] ?? []) {
                if (!dfs(nei)) {
                    return false;
                }
            }

            visited.add(c);
            cycle.delete(c);
            output.push(c);

            return true
        };

        for (let k of Object.keys(adj)) {
            if(!dfs(k)){
                return ""
            }
        }

        return output.reverse().join("");
    }
}
