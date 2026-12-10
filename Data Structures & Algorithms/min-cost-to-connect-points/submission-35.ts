class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const visited = new Set();
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        minHeap.enqueue([0, 0]);

        let total = 0;
        while (visited.size !== points.length) {
            const [cost, nextPoint] = minHeap.dequeue();

            if (visited.has(nextPoint)) {
                continue;
            }

            visited.add(nextPoint);
            total += cost;

            for (let j = 0; j < points.length; j++) {
                if (visited.has(j)) continue;

                const diff =
                    Math.abs(points[nextPoint][0] - points[j][0]) +
                    Math.abs(points[nextPoint][1] - points[j][1]);

                minHeap.enqueue([diff, j]);
            }
        }

        return total;
    }
}
