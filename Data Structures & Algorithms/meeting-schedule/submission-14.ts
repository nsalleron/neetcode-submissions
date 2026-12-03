/**
 * Definition of Interval:
 * class Interval  {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals: Interval[]): boolean {
        if(intervals.length === 0) return true
        intervals = intervals.sort((a, b) => a.start - b.start)
        console.log({intervals})
        let prevEnd = intervals[0].end

        for(let i = 1; i < intervals.length; i++){
            if(prevEnd > intervals[i].start){
                return false
            }
            prevEnd = intervals[i].end

        }

        return true
    }
}
