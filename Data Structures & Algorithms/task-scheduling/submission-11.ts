class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        const map = {}
        for(let t of tasks){
            map[t] = (map[t] ?? 0) + 1
        }

        const minHeap = new PriorityQueue((a, b) => {return b[1] - a[1]})
        let q = []
        let front = 0
        let time = 0

        for(let k in map){
            minHeap.enqueue([0, map[k]])
        }

        while(!minHeap.isEmpty() || q.length > front){
            time++
            const task = minHeap.front()
            if(task && task[0] <= time){
                const [, taskCount] = minHeap.dequeue()
                const newCount = taskCount - 1

                if(newCount > 0){
                    q.push([time + n, newCount])
                }
            }
            if(q[front] && q[front][0] <= time){
                const task = q[front++]
                minHeap.enqueue(task)
            }

            
        }

        return time

        
    }
}
