class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
        if (!wordList.includes(endWord)) return 0;
        const adj = {};

        for (let w of [beginWord, ...wordList]) {
            for (let i = 0; i < w.length; i++) {
                const newWord = w.slice(0, i) + "*" + w.slice(i + 1);
                if (!adj[newWord]) adj[newWord] = [];
                adj[newWord].push(w);
            }
        }

        const q = [];
        let front = 0;
        const visited = new Set();
        q.push(beginWord);
        let res = 1;

        while (q.length > front) {
            const len = q.length - front;
            for (let i = 0; i < len; i++) {
                const node = q[front++];
                visited.add(node);

                if (node === endWord) {
                    return res;
                }

                for (let j = 0; j < node.length; j++) {
                    const newWord = node.slice(0, j) + "*" + node.slice(j + 1);
                    for (let newNode of adj[newWord] ?? []) {
                        if (!visited.has(newNode)) q.push(newNode);
                    }
                    adj[newWord] = [];
                }
            }
            res++;
        }

        return 0;
    }
}
