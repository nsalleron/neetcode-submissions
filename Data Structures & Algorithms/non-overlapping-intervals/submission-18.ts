class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        intervals.sort((a, b) => a[1] - b[1])
        let prevEnd = intervals[0][1]
        let count = 1
        for(let i = 1; i < intervals.length; i++){
            const [currentStart,] = intervals[i]
            if(currentStart >= prevEnd){
                prevEnd = intervals[i][1]
                count ++
            }
        }
        return intervals.length - count
    }
}
