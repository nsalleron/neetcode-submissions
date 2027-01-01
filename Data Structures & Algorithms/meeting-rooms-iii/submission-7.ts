class Solution {
    /**
     * @param {number} n
     * @param {number[][]} meetings
     * @return {number}
     */
    mostBooked(n: number, meetings: number[][]): number {
        meetings.sort((a, b) => a[0] - b[0]);
        const used = new PriorityQueue<[number, number]>((a, b) => {
            if (a[0] !== b[0]) return a[0] - b[0]; 
            return a[1] - b[1]; 
        });
        const available = new PriorityQueue((a, b) => {
            return a - b;
        });
        for (let i = 0; i < n; i++) {
            available.enqueue(i);
        }
        const res = Array.from({ length: n }, () => 0);

        for (let [startTime, endTime] of meetings) {
            while (!used.isEmpty() && startTime >= used.front()[0]) {
                const [, room] = used.dequeue();
                available.enqueue(room);
            }

            if (available.isEmpty()) {
                const [end, room] = used.dequeue();
                endTime = end + (endTime - startTime);
                available.enqueue(room);
            }
            const roomId = available.dequeue();
            res[roomId] += 1;
            used.enqueue([endTime, roomId]);
        }

        return res.indexOf(Math.max(...res));
    }
}
