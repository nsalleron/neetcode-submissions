class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adjList = {};

        for (let i = 0; i < points.length; i++) {
            let [xi, yi] = points[i];
            for (let j = i + 1; j < points.length; j++) {
                let [xy, yy] = points[j];

                const manhattan = Math.abs(xi - xy) + Math.abs(yi - yy);

                if (!adjList[i]) adjList[i] = [];
                if (!adjList[j]) adjList[j] = [];
                adjList[i].push([manhattan, j]);
                adjList[j].push([manhattan, i]);
            }
        }

        // console.log({ adjList });

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        const visited = new Set();
        minHeap.enqueue([0, 0]);
        let mst = 0;

        while (!minHeap.isEmpty()) {
            const [cost, node] = minHeap.dequeue();

            if (visited.has(node)) {
                continue;
            }

            visited.add(node);
            mst += cost;

            if (visited.size === points.length) {
                return mst;
            }

            for (let nei of adjList[node] ?? []) {
                if (visited.has(nei[1])) continue;
                minHeap.enqueue(nei);
            }
            adjList[node] = [];

        }

        return mst;
    }
}
