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
        const mst = [];
        const visited = new Set();

        for (let [cost, pt] of (adj[0] ?? [])) {
            minHeap.enqueue([cost, pt]);
        }
        visited.add(0)

        while (!minHeap.isEmpty()) {
            const [cost, point] = minHeap.dequeue();

            if (visited.size === points.length) {
                return mst.reduce((a, b) => a + b, 0);
            }

            if (visited.has(point)) {
                continue;
            }

            mst.push(cost);
            visited.add(point);

            for (let [newCost, newPoint] of (adj[point] ?? [])) {
                if (!visited.has(newPoint)) {
                    minHeap.enqueue([newCost, newPoint]);
                }
            }
        }

        return mst.reduce((a, b) => a + b, 0);
    }
}
