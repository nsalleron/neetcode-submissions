class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n: number, flights: number[][], src: number, dst: number, k: number): number {
        const INF = Infinity;
        const adj: number[][][] = Array.from({ length: n }, () => []);
        const dist: number[][] = Array.from({ length: n }, () => Array(k + 2).fill(INF));

        for (let [u, v, cst] of flights) {
            adj[u].push([v, cst]);
        }

        dist[src][0] = 0;
        const minHeap = new MinPriorityQueue((entry: number[]) => entry[0]);
        minHeap.push([0, src, -1]); // cost, node, stops
        while (!minHeap.isEmpty()) {
            const [cst, node, stops]: number[] = minHeap.pop();
            if (node === dst) return cst;
            if (stops === k || dist[node][stops + 1] < cst) continue;
            for (let [nei, w] of adj[node]) {
                const nextCst = cst + w;
                const nextStops = stops + 1;
                if (dist[nei][nextStops + 1] > nextCst) {
                    dist[nei][nextStops + 1] = nextCst;
                    minHeap.push([nextCst, nei, nextStops]);
                }
            }
        }
        return -1;
    }
}