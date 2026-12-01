class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        intervals.sort((a,b ) => a[1] - b[1])

        let res = [intervals[0]]
        let removeCount = 0
        for(let i = 1; i < intervals.length; i++){
            const [currS, currE] = intervals[i]
            const [prevS, prevE] = res[res.length - 1]

            if(prevE <= currS){
                res.push(intervals[i])
            } else {
                removeCount ++
            }
        }

        return removeCount

    }
}
