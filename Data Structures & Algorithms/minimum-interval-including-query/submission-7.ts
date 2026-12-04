class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} queries
     * @return {number[]}
     */
    minInterval(intervals: number[][], queries: number[]): number[] {
        intervals = intervals.sort((a, b) => a[0] - b[0])
        const sortedQueries = [...queries].sort((a, b) => a - b)

        let res = {}
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0])
        

        let i = 0
        for(let q of sortedQueries){

            while(i < intervals.length && q >= intervals[i][0]){
                const [start, end] = intervals[i]
                minHeap.enqueue([ end - start + 1, intervals[i][1]])
                i++
            }

            while(!minHeap.isEmpty() && minHeap.front()[1] < q){
                minHeap.dequeue()
            }

            res[q] = minHeap.size() > 0 ? minHeap.front()[0] : -1
        }

        return queries.map((e) => res[e])

    }
}
