class Solution {
    /**
     * @param {number} n
     * @param {number[][]} meetings
     * @return {number}
     */
    mostBooked(n: number, meetings: number[][]): number {
        meetings.sort((a, b) => a[0] - b[0]);
        const available = new PriorityQueue((a: number, b: number) => a - b);
        const used = new PriorityQueue((a: number[], b: number[]) =>
            a[0] === b[0] ? a[1] - b[1] : a[0] - b[0],
        );
        for (let i = 0; i < n; i++) {
            available.enqueue(i);
        }
        const count: number[] = new Array(n).fill(0);

        for (const [start, end] of meetings) {
            while (!used.isEmpty() && used.front()[0] <= start) {
                const room: number = used.dequeue()[1];
                available.enqueue(room);
            }

            let room: number;
            let newEnd = end;
            if (available.isEmpty()) {
                const [endTime, usedRoom]: number[] = used.dequeue();
                newEnd = endTime + (end - start);
                available.enqueue(usedRoom);
            }
            room = available.dequeue();
            used.enqueue([newEnd, room]);
            count[room]++;
        }

        return count.indexOf(Math.max(...count));
    }
}
