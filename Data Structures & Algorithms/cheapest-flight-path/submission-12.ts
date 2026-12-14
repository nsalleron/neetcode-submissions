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

        let costs = new Array(n).fill(Infinity)
        costs[src] = 0

        for (let i = 0; i <= k; i++) {
            let tempArray = [...costs]
            for(let [fromI, dstI, price] of flights){
                if(tempArray[fromI] === Infinity) continue
                tempArray[dstI] = Math.min(tempArray[dstI], costs[fromI] + price)
            }
            costs = tempArray
        }

        return costs[dst] === Infinity ? -1 : costs[dst]
    }
}
