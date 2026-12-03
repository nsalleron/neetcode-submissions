class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        const map = {};
        for (let task of tasks) {
            map[task] = (map[task] || 0) + 1;
        }

        const maxHeap = new PriorityQueue((a, b) => b[0] - a[0]);
        for (let size of Object.values(map)) {
            maxHeap.enqueue([size, 0]);
        }

        const q = [];
        let front = 0;
        let t = 0;
        while (!maxHeap.isEmpty() || q.length > front) {
            t++;
            const task = maxHeap.dequeue();
            if (task) {
                const newTask = [task[0] - 1, t + n];

                if (newTask[0] > 0) {
                    q.push(newTask);
                }
            }
            if (q.length > front && q[front][1] === t) {
                maxHeap.enqueue(q[front++]);
            }
        }

        return t;
    }
}
