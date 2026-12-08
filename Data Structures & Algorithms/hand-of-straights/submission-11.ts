class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        const map = new Map<number, number>();

        for (let num of hand) {
            map.set(num, (map.get(num) || 0) + 1);
        }

        const minHeap = new MinPriorityQueue()
        for(let k of map.keys()){
            minHeap.enqueue(k)
        }

        while (!minHeap.isEmpty()) {
            let min = minHeap.front()

            for (let i = 0; i < groupSize; i++) {
                let value = map.get(min);
                if(!value){
                    return false
                }
                map.set(min, value - 1)
                if (map.get(min) === 0) {
                    minHeap.dequeue()
                }

                min = min + 1
            }
        }

        return true
    }
}
