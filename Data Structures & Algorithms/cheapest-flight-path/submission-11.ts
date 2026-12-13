class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n: number, flights: number[][], src: number, dst: number, k: number) {
        let costs = Array.from({ length: n }, () => +Infinity);
        costs[src] = 0;

        for (let i = 0; i <= k; i++) {
            const tempArray = [...costs];
            for (let [fromI, toI, priceI] of flights) {
                if (costs[fromI] === +Infinity) continue;
                tempArray[toI] = Math.min(costs[fromI] + priceI, tempArray[toI]);
            }
            costs = tempArray;
        }

        return costs[dst] === +Infinity ? -1 : costs[dst];
    }
}
