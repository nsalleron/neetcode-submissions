class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const maxHeap = new MaxPriorityQueue()
        stones.forEach((e) => maxHeap.enqueue(e))

        while(maxHeap.size() > 1){
            let stoneA = maxHeap.dequeue() ?? 0
            let stoneB = maxHeap.dequeue() ?? 0

            if(stoneA === stoneB){
                continue
            } else {
                const res = Math.abs(stoneA - stoneB)
                maxHeap.enqueue(res)
            }
        }

        return maxHeap.size() === 0? 0 : maxHeap.front()


    }
}
