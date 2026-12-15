class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        intervals.sort((a, b) => a[1] - b[1])
        let res = [intervals[0]]
        for(let i = 1; i < intervals.length; i++){
            const [currentStart, currentEnd] = intervals[i]
            const [prevStart, prevEnd] = res[res.length - 1]
            if(currentStart >= prevEnd){
                res.push(intervals[i])
            }
        }
        console.log(intervals)
        return intervals.length - res.length
    }
}
