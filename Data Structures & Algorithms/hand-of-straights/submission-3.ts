class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        //if (hand.length % groupSize !== 0) return false;

        let count = new Map<number, number>()
        for(let v of hand){
            count.set(v, (count.get(v) || 0) + 1)
        }

        const minHeap = new MinPriorityQueue()
        for(let c of count.keys()){
            minHeap.enqueue(c)
        }

        while(!minHeap.isEmpty()){
            let first = minHeap.front()
            for(let i = first; i < first + groupSize; i++){
                if(!count.has(i)){
                    return false
                }
                count.set(i, count.get(i) - 1)
                if(count.get(i) === 0){
                    if(i != minHeap.front()){
                        return false
                    }
                    minHeap.dequeue()
                }
            }
        }

        return true;
    }
}
