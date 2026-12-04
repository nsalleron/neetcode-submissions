class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        let adjList = {};
        for (let time of times) {
            if (!adjList[time[0]]) adjList[time[0]] = [];

            adjList[time[0]].push([time[1], time[2]]);
        }

        const minHeap = new PriorityQueue((a, b) => a[1] - b[1]);
        const res = {};

        for (let nei of adjList[k] ?? []) {
            minHeap.enqueue(nei);
        }
        res[k] = 0;
        while (!minHeap.isEmpty()) {
            const [node, time] = minHeap.dequeue();

            if (node in res) {
                continue;
            }

            res[node] = time;

            for (let [dest, nextTime] of adjList[node] ?? []) {
                minHeap.enqueue([dest, time + nextTime]);
            }
        }

        return Object.keys(res).length === n ? Math.max(...Object.values<number>(res)) : -1;
    }
}
