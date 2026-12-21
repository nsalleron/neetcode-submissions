class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        const adj = {};
        for (let [u, v, t] of times) {
            if (!adj[u]) adj[u] = [];
            adj[u].push([v, t]);
        }

        const minHeap = new PriorityQueue((a, b) => a[1] - b[1]);
        let res = {};
        let visitedCount = 0
        let maxTime = 0
        minHeap.enqueue([k, 0]);
        while (!minHeap.isEmpty()) {
            const [nextNode, time] = minHeap.dequeue();

            if (visitedCount === n) {
                return maxTime
            }
            if (nextNode in res) {
                continue;
            }

            res[nextNode] = time;
            maxTime = Math.max(maxTime, time)
            visitedCount ++
            for (let nei of (adj[nextNode] ?? [])) {
                if (nei[0] in res) continue;
                minHeap.enqueue([nei[0], nei[1] + time]);
            }
        }

        return visitedCount === n ? maxTime : -1;
    }
}
