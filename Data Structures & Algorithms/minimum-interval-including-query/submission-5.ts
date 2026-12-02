class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} queries
     * @return {number[]}
     */
    minInterval(intervals: number[][], queries: number[]): number[] {
        const res = {};

        intervals = intervals.sort((a, b) => a[0] - b[0]);
        const sortedQueries = [...queries].sort((a, b) => a - b);

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);

        let i = 0;
        for (let q of sortedQueries) {
            while (i < intervals.length && intervals[i][0] <= q) {
                minHeap.enqueue([intervals[i][1] - intervals[i][0] + 1, intervals[i][1]]);
                i++
            }

            while (minHeap.size() > 0 && minHeap.front()[1] < q) {
                minHeap.dequeue();
            }

            res[q] = minHeap.size() > 0 ? minHeap.front()[0] : -1;
        }

        console.log({res})
        return queries.map((e) => res[e]);
    }
}
