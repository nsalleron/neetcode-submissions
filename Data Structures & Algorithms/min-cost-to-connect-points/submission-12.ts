class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        if (points.length <= 1) return 0;
        const adjList: number[][][] = Array.from({ length: points.length }, () => []);

        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const dist =
                    Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);

                adjList[i].push([dist, j]); 
                adjList[j].push([dist, i]); 
            }
        }

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        for (let [weigth, node] of adjList[0]) {
            minHeap.enqueue([weigth, node]);
        }

        const mst = [];
        const visited = new Set();
        visited.add(0);

        while (!minHeap.isEmpty()) {
            const [w, node] = minHeap.dequeue();
            if (visited.size === points.length) {
                return mst.reduce((a, b) => a + b, 0);
            }
            if (visited.has(node)) {
                continue;
            }

            mst.push(w);
            visited.add(node);

            for (let [w, neiNode] of adjList[node] ?? []) {
                if (!visited.has(neiNode)) {
                    minHeap.enqueue([w, neiNode]);
                }
            }
        }

        return mst.reduce((a, b) => a + b, 0);
    }
}
