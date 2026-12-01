class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        intervals.sort((a, b) => a[0] - b[0])
        const res = [intervals[0]]

        for(let i = 1; i < intervals.length; i++){
            const [, prevE] = res[res.length - 1]
            const [currS, currE] = intervals[i]

            if(prevE < currS){
                res.push(intervals[i])
            } else { 
                res[res.length - 1][1] = Math.max(prevE, currE)
            }
        }

        return res
    }
}
