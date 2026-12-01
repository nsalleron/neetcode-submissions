class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        intervals.sort((a,b ) => a[0] - b[0])

        let prevEnd = intervals[0][1]
        let removeCount = 0
        for(let i = 1; i < intervals.length; i++){
            const [currS, currE] = intervals[i]

            if(currS >= prevEnd){
                prevEnd = intervals[i][1]
            } else {
                removeCount ++
                prevEnd = Math.min(prevEnd, currE)
            }
        }

        return removeCount

    }
}
