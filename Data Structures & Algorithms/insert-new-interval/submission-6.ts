class Solution {
    /**
     * @param {number[][]}
     * @param {number[]}
     * @return {number[][]}
     */
    insert(intervals: number[][], newInterval: number[]): number[][] {
        const res = [];
        let [intS, intE] = newInterval;
        let inserted = false

        for (let i = 0; i < intervals.length; i++) {
            const [currS, currE] = intervals[i];

            if(currE < intS){
                res.push(intervals[i])
            } else if (currS > intE){
                if (!inserted) {
                    res.push([intS, intE]);
                    inserted = true;
                }
                res.push(intervals[i])
            } else {
                intS = Math.min(intS, currS);
                intE = Math.max(intE, currE);
            }
        }
        
        if(!inserted){
            res.push([intS, intE])
        }

        return res;
    }
}
