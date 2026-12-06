class Solution {
    /**
     * @param {string[]} words
     * @returns {string}
     */
    foreignDictionary(words: string[]): string {
        const adjList = [];
        for (let i = 1; i < words.length; i++) {
            let wordA = words[i - 1];
            let wordB = words[i];

            if (wordA.length > wordB.length && wordA.startsWith(wordB)) {
                return "";
            }

            for (let j = 0; j < Math.min(wordA.length, wordB.length); j++) {
                if (!adjList[wordA[j]]) {
                    adjList[wordA[j]] = [];
                }
                if (!adjList[wordB[j]]) {
                    adjList[wordB[j]] = [];
                }
                if (wordA[j] !== wordB[j]) {
                    adjList[wordA[j]].push(wordB[j]);
                    break; 
                }
            }
        }

        const visited = new Set();
        const cycle = new Set();
        const output = [];

        const dfs = (c: string) => {
            if (visited.has(c)) {
                return true;
            }
            if (cycle.has(c)) {
                return false;
            }

            cycle.add(c);

            for (let nei of adjList[c] ?? []) {
                if(!dfs(nei)){
                    return false
                }
            }

            visited.add(c);
            cycle.delete(c);
            output.push(c);

            return true
        };

        for (let w of words) {
            for (let c of w) {
                if(!dfs(c)){
                    return ""
                }
            }
        }

        return output.reverse().join("");
    }
}
