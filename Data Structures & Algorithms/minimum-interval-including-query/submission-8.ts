class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} queries
     * @return {number[]}
     */
    minInterval(intervals: number[][], queries: number[]): number[] {
        intervals.sort((a, b) => a[0] - b[0])
        const sortedQueries = [...queries].sort((a, b) => a - b)

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0])
        const res = {}
        let i = 0
        for(let query of sortedQueries){
            while(i < intervals.length && query >= intervals[i][0]){
                const [start, end] = intervals[i]
                minHeap.enqueue([end - start + 1, start, end])
                i++
            }

            while(minHeap.front() !== null && query > minHeap.front()[2]){
                minHeap.dequeue()
            }


            res[query] = minHeap.front() === null ? -1 : minHeap.front()[0]
        }

        return queries.map((e) => res[e] ?? - 1)
    }
}
