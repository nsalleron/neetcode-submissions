class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if (hand.length % groupSize !== 0) {
            return false;
        }

        let n = hand.length / groupSize
        
        const map = {}
        for(let num of hand){
            map[num] = (map[num] || 0) + 1
        }

        const minHeap = new MinPriorityQueue()
        for(let k in map){
            minHeap.enqueue(Number(k))
        }

        while(!minHeap.isEmpty()){
            let count = Number(minHeap.front())
            for(let i = count; i < count + groupSize; i++){
                if(!map[i]) return false
                
                map[i] = map[i] - 1

                if(map[minHeap.front()] === 0){
                    if(minHeap.front() !== i){
                        console.log({minHeap: minHeap.toArray(), i})
                        return true
                    }
                    minHeap.dequeue()
                }
            }
        }

        return true
    }
}
