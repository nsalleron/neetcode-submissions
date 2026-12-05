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
        let prices = Array.from({length:n}, () => Infinity)
        prices[src] = 0

        for(let i = 0; i < k + 1; i++){
            const tempPrices = [...prices]
            for(let [src, dest, cost] of flights){
                if(prices[src] === Infinity){
                    continue
                }
                if(prices[src] + cost < tempPrices[dest]){
                    tempPrices[dest] = prices[src] + cost
                }
            }

            prices = tempPrices
        }

        return prices[dst] === Infinity ? -1 : prices[dst]












    }
}
