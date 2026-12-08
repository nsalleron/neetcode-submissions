class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adj: number[][][] = Array.from({ length: points.length }, () => []);
        const visited = new Set();
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);

        let mst = 0;
        minHeap.enqueue([0, 0]);

        while (visited.size < points.length) {
            const [cost, i] = minHeap.dequeue();

            if (visited.has(i)) {
                continue;
            }

            mst += cost;
            visited.add(i);

            // On explore tous les voisins possibles EN DIRECT
        for (let j = 0; j < points.length; j++) {
            if (!visited.has(j)) {
                const dist = Math.abs(points[i][0] - points[j][0]) + 
                             Math.abs(points[i][1] - points[j][1]);
                
                minHeap.enqueue([dist, j]);
            }
        }
        }

        return mst;
    }
}
