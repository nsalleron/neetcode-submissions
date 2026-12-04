class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals: number[][], newInterval: number[]): number[][] {
        if(intervals.length === 0) return [newInterval]

        intervals = intervals.sort((a, b) => a[0] - b[0])

        let pushed = false
        let res = []
        for(let i = 0; i < intervals.length; i++){
            let [curS, curE] = intervals[i]
            let [newS, newE] = newInterval
            if(newE < curS){
                if(!pushed){
                    pushed = true
                    res.push(newInterval)
                }
                res.push(intervals[i])
            } else if (newS > curE){
                res.push(intervals[i])
            }else {
                newInterval = [
                    Math.min(curS, newS),
                    Math.max(curE, newE)
                ]
            }
        }

        if(!pushed){
            res.push(newInterval)
        }

        return res
    }
}
