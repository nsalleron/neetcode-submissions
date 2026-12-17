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
     * @return {number}
     */
    minMeetingRooms(intervals: Interval[]): number {
        intervals.sort((a, b) => a.start - b.start)
        const minHeap = new PriorityQueue((a, b) => a - b)

        for(let interval of intervals){
            if(minHeap.front() <= interval.start){
                minHeap.dequeue()
            } 
            minHeap.enqueue(interval.end)
        }

        return minHeap.size()
    }
}
