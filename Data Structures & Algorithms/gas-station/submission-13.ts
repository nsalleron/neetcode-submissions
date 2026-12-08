class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    canCompleteCircuit(gas: number[], cost: number[]): number {
        let start = 0
        let currentSum = 0
        let totalSum = 0
        for(let i = 0; i < gas.length; i++){
            const profit = gas[i] - cost[i]

            totalSum += profit
            currentSum += profit

            if(currentSum < 0){
                currentSum = 0
                start = i + 1
            }
        }

        return totalSum >= 0 ? start : -1



    }
}
