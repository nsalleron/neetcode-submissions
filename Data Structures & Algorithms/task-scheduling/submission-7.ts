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

        while(!minHeap.isEmpty() || q.length > 0){
            //console.log({ time, minHeap: minHeap.toArray(), q})
            const task = minHeap.front()
            if(task && task[0] <= time){
                const [, taskCount] = minHeap.dequeue()
                const newCount = taskCount - 1

                if(newCount > 0){
                    q.push([time + n, newCount])
                }
            }
            if(q[0] && q[0][0] <= time){
                const task = q.shift()
                front++
                minHeap.enqueue(task)
            }

            time++
        }

        return time

        
    }
}
