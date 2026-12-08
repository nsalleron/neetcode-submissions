class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        let adjList = {}
        for(let [u, v, t] of times){
            if(!adjList[u]) adjList[u] = []
            adjList[u].push([v, t])
        }
        const minHeap = new PriorityQueue((a, b) => a[1] - b[1])
        const res = {}

        for(let e of (adjList[k] ?? [])){
            minHeap.enqueue(e)
        }
        res[k] = 0

        while(!minHeap.isEmpty()){
            const [dest, time] = minHeap.dequeue()

            
            if(dest in res){
                continue
            }

            res[dest] = time


            for(let nei of (adjList[dest] ?? [])){
                const [newDest, newTime] = nei
                    minHeap.enqueue([newDest, time + newTime])
            }
        }


        return Object.keys(res).length === n ? Math.max(...Object.values<number>(res)) : -1
    }
}
