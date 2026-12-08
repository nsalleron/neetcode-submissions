class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        const map = new Map<number, number>();
        if (hand.length % groupSize !== 0) {
            return false;
        }
        for (let num of hand) {
            map.set(num, (map.get(num) || 0) + 1);
        }

        const minHeap = new MinPriorityQueue();
        for (let k of map.keys()) {
            minHeap.enqueue(k);
        }

        while (!minHeap.isEmpty()) {
            const first = minHeap.front();

            for (let current = first; current < first + groupSize; current++) {
                const count = map.get(current);
                if (!count) {
                    return false;
                }

                map.set(current, count - 1);

                if (map.get(current) === 0) {
                    if (minHeap.front() !== current) {
                        return false;
                    }
                    minHeap.dequeue();
                }
            }
        }

        return true;
    }
}
