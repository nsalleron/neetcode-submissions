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

        while (map.size !== 0) {
            let min = Math.min(...map.keys());

            for (let i = 0; i < groupSize; i++) {
                let value = map.get(min);
                if(!value){
                    return false
                }
                map.set(min, value - 1)
                if (map.get(min) === 0) {
                    map.delete(min);
                }

                min = min + 1
            }
        }

        return true
    }
}
