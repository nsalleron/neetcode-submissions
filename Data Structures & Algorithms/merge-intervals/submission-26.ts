class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        intervals.sort((a, b) => a[0] - b[0])
        let res = [intervals[0]]

        for(let i = 1; i < intervals.length; i++){
            const [currStart, currEnd] = intervals[i]
            const [prevStart, prevEnd] = res[res.length - 1]

            if(currStart <= prevEnd){
                res[res.length - 1] = [
                    Math.min(currStart, prevStart),
                    Math.max(currEnd, prevEnd)
                ]
            } else {
                res.push(intervals[i])
            }
        }

        return res
        

    }
}
