class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adj = {};
        for (let i = 0; i < points.length; i++) {
            adj[i] = [];
        }
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const diff =
                    Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);

                adj[i].push([diff, j]);
                adj[j].push([diff, i]);
            }
        }

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        const visited = new Set();

        for (let diff of adj[0]) {
            minHeap.enqueue(diff);
        }
        visited.add(0);

        let totalCost = 0;
        while (!minHeap.isEmpty()) {
            const [cost, nextPoint] = minHeap.dequeue();
            if(visited.has(nextPoint)){
                continue
            }
            if (visited.size === points.length) {
                return totalCost;
            }

            totalCost += cost;
            visited.add(nextPoint);
            for (let diff of adj[nextPoint]) {
                if (!visited.has(diff[1])) {
                    minHeap.enqueue(diff);
                }
            }
        }

        return totalCost;
    }
}
