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

        const visited = new Set()
        for(let e of (adjList[k] ?? [])){
            minHeap.enqueue(e)
        }
        res[k] = 0

        for(let k in adjList){
            console.log(k, adjList[k])
        }
        while(!minHeap.isEmpty()){
            console.log({front: minHeap.front(), res})
            const [dest, time] = minHeap.dequeue()

            res[dest] = Math.min(res[dest] ?? Infinity, time)
            
            if(visited.has(dest)){
                continue
            }

           

            visited.add(dest)

            for(let nei of (adjList[dest] ?? [])){
                const [newDest, newTime] = nei
                if(!visited.has(newDest)){
                    minHeap.enqueue([newDest, time + newTime])
                }
            }
        }


        return Object.keys(res).length === n ? Math.max(...Object.values<number>(res)) : -1
    }
}
