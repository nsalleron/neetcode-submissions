class Solution {
    /**
     * @param {number[][]}
     * @param {number[]}
     * @return {number[][]}
     */
    insert(intervals: number[][], newInterval: number[]): number[][] {
        const res = [];
        let [intS, intE] = newInterval;
        let pushed = false

        for(let i = 0; i < intervals.length; i++){
            const [currS, currE] = intervals[i]

            if(currE < intS){
                res.push(intervals[i])
            } else if (intE < currS){
                if(!pushed){
                    res.push([intS, intE])
                    pushed = true
                }
                res.push(intervals[i])
            } else {
                intS = Math.min(currS, intS)
                intE = Math.max(currE, intE)
            }
        }

        if(!pushed){
            res.push([intS, intE])
        }

        return res;
    }
}
