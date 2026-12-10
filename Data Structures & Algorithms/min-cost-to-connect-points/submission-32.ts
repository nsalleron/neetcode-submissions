class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adj = {};
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                if (!adj[i]) adj[i] = [];
                if (!adj[j]) adj[j] = [];

                const diff = Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);

                adj[i].push([diff, j])
                adj[j].push([diff, i])
            }
        }

        const visited = new Set()
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0])
        for(let distWithPoint of (adj[0] ?? [])){
            minHeap.enqueue(distWithPoint)
        }
        visited.add(0)
        let total = 0
        while(visited.size !== points.length){
            const [cost, nextPoint] = minHeap.dequeue()

            if(visited.has(nextPoint)){
                continue
            }

            visited.add(nextPoint)
            total += cost

            for(let nei of (adj[nextPoint] ?? [])){
                if(!visited.has(nei[1])){
                    minHeap.enqueue(nei)
                }
            }
        }

        return total
        

    }
}
