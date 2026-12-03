class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if(hand.length % groupSize !== 0) return false

        const map = {}
        for(let num of hand){
            map[num] = (map[num] || 0) + 1
        }

        const minHeap = new MinPriorityQueue()
        for (let k in map){
            minHeap.enqueue(Number(k))
        }

        while(!minHeap.isEmpty()){
            const min = minHeap.front()
            for(let i = min; i < min + groupSize; i++){
                if(!map[i]) return false
                map[i] = map[i] - 1

                if(map[i] === 0){
                    if(minHeap.front() !== i){
                        return false
                    } 
                    minHeap.dequeue()
                }
            }
        }

        return true
    }
}
