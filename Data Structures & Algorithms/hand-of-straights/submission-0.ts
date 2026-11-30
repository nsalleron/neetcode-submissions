class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if (hand.length % groupSize !== 0) return false;

        let count = Array.from({ length: 1000 + 1 }, () => 0);
        for (let n of hand) {
            count[n]++;
        }

        let min = 0;
        while (min < count.length && count[min] === 0) min++;

        while (min < count.length) {
            const start = min;
            for (let i = start; i < start + groupSize; i++) {
                if(count[i] === 0){
                    return false
                }
                count[i]--;
                if(i === min && count[min] === 0){
                    min++
                    while(min < count.length && count[min] === 0) min++
                }
            }
        }

        return true;
    }
}
