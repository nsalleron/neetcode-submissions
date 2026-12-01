class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {

        const adjList = {}
        for(let [src, dest, time] of times){
            if(!adjList[src]){
                adjList[src] = []
            }
            adjList[src].push([dest, time])
        }

        const res: Record<number, number> = {}

        const minHeap = new PriorityQueue((a, b) => a[1] - b[1])
        minHeap.enqueue([k, 0])

        while(!minHeap.isEmpty()){
            const [node, time] = minHeap.dequeue()

            if (node in res) {
                continue;
            }

            res[node] = time

            for(let [dest, nextTime] of (adjList[node] ?? [])){
                if (!(dest in res)) {
                    minHeap.enqueue([dest, time + nextTime])
                }
            }
        }

        return Object.keys(res).length !== n ? -1 : Math.max(...Object.values(res))
    }
}
