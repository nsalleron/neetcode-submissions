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
     * @returns {number}
     */
    minMeetingRooms(intervals: Interval[]): number {
        intervals = intervals.sort((a, b) => a.start - b.start)
        const minHeap = new PriorityQueue((a, b) => a.end - b.end);

        for (let interval of intervals) {
            let front = minHeap.front();

            if (front && front.end <= interval.start) {
                minHeap.dequeue();
                minHeap.enqueue(interval);
            } else {
                minHeap.enqueue(interval);
            }
        }

        return minHeap.size();
    }
}
