class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    canCompleteCircuit(gas: number[], cost: number[]): number {

        let total = 0
        let totalNet = 0
        let start = 0

        for(let i = 0; i < gas.length; i++){
            const diff = gas[i] - cost[i]
            total += diff
            totalNet += diff

            if(total < 0){
                total = 0
                start = i + 1
            }
        }

        return totalNet >= 0 ? start : -1
    }
}