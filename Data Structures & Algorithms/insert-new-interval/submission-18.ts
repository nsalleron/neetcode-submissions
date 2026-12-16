class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals: number[][], newInterval: number[]): number[][] {
        let res = [];

        let added = false;

        for (let i = 0; i < intervals.length; i++) {
            const [currS, currE] = intervals[i];
            const [newS, newE] = newInterval;

            if (newE < currS) {
                if (!added) {
                    added = true;
                    res.push(newInterval);
                }
                res.push(intervals[i]);
            } else if (currE < newS) {
                res.push(intervals[i]);
            } else {
                newInterval = [Math.min(newS, currS), Math.max(newE, currE)];
            }
        }

        if (!added) {
            res.push(newInterval);
        }

        return res;
    }
}
