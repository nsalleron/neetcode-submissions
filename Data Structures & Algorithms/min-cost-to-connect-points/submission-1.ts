class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adjList = {}

        for(let i = 0; i < points.length; i++){
            adjList[i] = { pos: points[i], nei: [] }

            for(let point of points){
                let [xi, yi] = adjList[i].pos
                const man = Math.abs(xi - point[0]) + Math.abs(yi - point[1])

                if(man === 0) continue
                adjList[i].nei.push([man, points.indexOf(point)])
            }
        }

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0])
        for(let [weigth, node] of adjList[0].nei){
            minHeap.enqueue([weigth, node])
        }

        const mst = []
        const visited = new Set()
        visited.add(0)

        while(!minHeap.isEmpty()){
            const [w, node] = minHeap.dequeue()
            if(visited.has(node)){
                continue
            }

            mst.push(w)
            visited.add(node)

            for(let [w, neiNode] of (adjList[node].nei ?? [])){
                if(!visited.has(neiNode)){
                    minHeap.enqueue([w, neiNode])
                }
            }
        }
     


        return mst.reduce((a, b) => a + b, 0)

    }
}
