class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        
        const maxHeap = new PriorityQueue((a, b) => b[0] - a[0])

        for(let [x, y] of points){
            const dist = x**2 + y**2

            maxHeap.enqueue([dist, x, y])
            if(maxHeap.size() > k){
                maxHeap.dequeue()
            } 
        }

        return maxHeap.toArray().map((e) => [e[1], e[2]])
    }
}
