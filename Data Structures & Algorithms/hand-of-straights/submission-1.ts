class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if (hand.length % groupSize !== 0) return false;

        let count = {};
        for (let n of hand) {
            count[n] = (count[n] || 0) + 1;
        }

        const minHeap = new MinPriorityQueue();
        for (const key in count) {
            minHeap.enqueue(Number(key));
        }

        while (!minHeap.isEmpty()) {
            const start = minHeap.front();
            for (let i = start; i < start + groupSize; i++) {
                if (!(i in count) || count[i] === 0) {
                    return false;
                }
                count[i]--;
                if (count[i] === 0) {
                    if (i !== minHeap.front()) {
                        return false;
                    }
                    minHeap.dequeue();
                }
            }
        }

        return true;
    }
}
