class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if(hand.length % groupSize !== 0) return false
        const minHeap = new MinPriorityQueue();
        const map = {};

        for (let h of hand) {
            if (!map[h]) map[h] = 0;
            map[h] += 1;
        }

        for (let k in map) {
            minHeap.enqueue(parseInt(k));
        }

        while (!minHeap.isEmpty()) {
            const value = minHeap.front();
            for (let i = value; i < value + groupSize; i++) {
                if(!map[i]) return false
                map[i] -= 1;

                if (map[i] === 0) {
                    if(i !== minHeap.front()){
                        return false
                    }
                    minHeap.dequeue()
                }
            }
        }

        return true
    }
}
