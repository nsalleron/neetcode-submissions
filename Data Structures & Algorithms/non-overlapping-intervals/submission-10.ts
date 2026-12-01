class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        intervals.sort((a,b ) => a[1] - b[1])


        let prevEnd = intervals[0][1]
        let removeCount = 0
        for(let i = 1; i < intervals.length; i++){
            const [currS, currE] = intervals[i]

            if(prevEnd <= currS){
                prevEnd = Math.max(intervals[i][1], prevEnd)
            } else {
                removeCount ++
            }
        }

        return removeCount

    }
}
