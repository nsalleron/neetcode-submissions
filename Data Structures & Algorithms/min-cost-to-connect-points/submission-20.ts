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
        let mst = 0
        const visited = new Set();

        minHeap.enqueue([0, 0]);

        while (visited.size < points.length) {
            const [cost, point] = minHeap.dequeue();

            if (visited.has(point)) {
                continue;
            }

            mst += cost;
            visited.add(point);

            for (let [newCost, newPoint] of (adj[point] ?? [])) {
                if (!visited.has(newPoint)) {
                    minHeap.enqueue([newCost, newPoint]);
                }
            }
        }

        return mst
    }
}
