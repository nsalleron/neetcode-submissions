class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        const adj = {}
        for(let [u, v, t] of times){
            if(!adj[u]) adj[u] = []
            adj[u].push([t, v])
        }

        const visited = new Set()
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0])
        for(let node of (adj[k] ?? [])){
            minHeap.enqueue(node)
        }
        visited.add(k)
        let res = {
            [k] : 0
        }        

        while(!minHeap.isEmpty()){
            const [time, node] = minHeap.dequeue()

            if(visited.has(node)) continue

            visited.add(node)
            res[node] = time

            for(let [cost, newNode] of (adj[node] ?? [])){
                if(visited.has(newNode)) continue
                minHeap.enqueue([time + cost, newNode])
            }
        }

        return Object.keys(res).length === n ? Math.max(...Object.values(res)) : -1

    }
}
