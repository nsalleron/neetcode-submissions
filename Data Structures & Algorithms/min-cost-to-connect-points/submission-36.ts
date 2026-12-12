class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adj = {};

        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                let pointA = points[i];
                let pointB = points[j];

                const dist = Math.abs(pointA[0] - pointB[0]) + Math.abs(pointA[1] - pointB[1]);
                if (!adj[i]) adj[i] = [];
                if (!adj[j]) adj[j] = [];

                adj[i].push([dist, j]);
                adj[j].push([dist, i]);
            }
        }

     
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        const visited = new Set();

        minHeap.enqueue([0, 0]);
        let total = 0;

        while (!minHeap.isEmpty()) {
            const [cost, point] = minHeap.dequeue();

            if(visited.has(point)){
                continue
            }

            total += cost;
            visited.add(point)

            if (visited.size === points.length) {
                return total;
            }

            for (let nei of adj[point] ?? []) {
                if (!visited.has(nei[1])) {
                    minHeap.enqueue(nei);
                }
            }
        }

        return total;
    }
}
