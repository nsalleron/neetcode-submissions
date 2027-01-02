class Solution {
    /**
     * @param {string[][]} equations
     * @param {number[]} values
     * @param {string[][]} queries
     * @return {number[]}
     */
    calcEquation(equations: string[][], values: number[], queries: string[][]) {
        const adjList = {};
        for (let i = 0; i < equations.length; i++) {
            let [num, dem] = equations[i];

            if (!adjList[num]) adjList[num] = [];
            if (!adjList[dem]) adjList[dem] = [];

            adjList[num].push([dem, values[i]]);
            adjList[dem].push([num, 1 / values[i]]);
        }

        const bfs = (src: string, target: string) => {
            if (!adjList[src] || !adjList[target]) return -1;

            const q = [];
            let front = 0;
            const visited = new Set();

            q.push([src, 1]);

            while (q.length > front) {
                const qLen = q.length - front;
                for (let i = 0; i < qLen; i++) {
                    const [node, w] = q[front++];

                    visited.add(node);

                    if (node === target) {
                        return w;
                    }

                    for (let [nei, weight] of adjList[node]) {
                        if (!visited.has(nei)) {
                            q.push([nei, w * weight]);
                        }
                    }
                }
            }

            return -1;
        };

        let res = [];
        for (let querie of queries) {
            res.push(bfs(querie[0], querie[1]));
        }

        return res;
    }
}
