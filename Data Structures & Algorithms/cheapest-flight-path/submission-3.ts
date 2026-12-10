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
        let prices = Array.from({ length: n }, () => Infinity);
        prices[src] = 0;

        for (let i = 0; i <= k; i++) {
            const tempPrices = [...prices];
            for (let [src, dest, price] of flights) {
                if(prices[src] === Infinity) continue
                tempPrices[dest] = Math.min(tempPrices[dest], prices[src] + price)
            }
            prices = tempPrices;
        }

        return prices[dst] === Infinity ? -1 : prices[dst];
    }
}
