class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        const adj = {};

        for (let [src, dest, time] of times) {
            if (!adj[src]) {
                adj[src] = [];
            }
            adj[src].push([dest, time]);
        }

        const res = {};

        const minHeap = new PriorityQueue((a, b) => a[1] - b[1]);
        minHeap.enqueue([k, 0]);

        while (!minHeap.isEmpty()) {
            const [src, time] = minHeap.dequeue();

            if (src in res) {
                continue;
            }

            res[src] = time;

            console.log({res})
            for (let [dest, nextTime] of (adj[src] ?? [])) {
                if (!(dest in res)) {
                    minHeap.enqueue([dest, time + nextTime]);
                }
            }
        }


        return Object.keys(res).length !== n ? -1 : Math.max(...Object.values<number>(res))
    }
}
