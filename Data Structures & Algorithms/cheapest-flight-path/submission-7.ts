class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(
        n: number,
        flights: number[][],
        src: number,
        dst: number,
        k: number,
    ) {
        let costs = Array.from({length: n}, () => Infinity)

        costs[src] =0

        for(let i = 0; i <= k; i++){
            const tempCosts = [...costs]
            for(let [src, dest, newCost] of flights){
                if(costs[src] === Infinity) continue
                tempCosts[dest] = Math.min(tempCosts[dest], costs[src] + newCost)
            }
            costs = tempCosts
        } 

        return costs[dst] === Infinity ? -1 : costs[dst]
    }
}
