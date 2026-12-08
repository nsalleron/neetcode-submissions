class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adj = {};
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const dist =
                    Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);
                if (!adj[i]) adj[i] = [];
                if (!adj[j]) adj[j] = [];
                adj[i].push([dist, j]);
                adj[j].push([dist, i]);
            }
        }

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);

        for (let origin of (adj[0] ?? [])) {
            minHeap.enqueue(origin);
        }

        const mst = [];
        const visited = new Set();
        visited.add(0);

        while (!minHeap.isEmpty()) {
            const [cost, n] = minHeap.dequeue();

            if (visited.size === points.length) {
                return mst.reduce((a, b) => a + b, 0);
            }
            if (visited.has(n)) {
                continue;
            }

            mst.push(cost);
            visited.add(n);

            for (let [oldCost, newN] of adj[n]) {
                if (!visited.has(newN)) {
                    minHeap.enqueue([oldCost, newN]);
                }
            }
        }

        return mst.reduce((a, b) => a + b, 0);
    }
}
