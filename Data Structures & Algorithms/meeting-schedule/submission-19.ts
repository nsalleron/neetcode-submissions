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
     * @return {boolean}
     */
    canAttendMeetings(intervals: Interval[]): boolean {
        intervals.sort((a, b) => a.start - b.start)
        let prevEnd = 0
        for(let interval of intervals){
            if(prevEnd > interval.start){
                return false
            }
            prevEnd = interval.end
        }
        return true
    }
}
