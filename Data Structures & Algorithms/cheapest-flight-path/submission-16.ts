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
        let res = Array.from({length: n}, () => Infinity)
        res[src] = 0

        for(let i = 0; i <= k; i++){
            const temp = [...res]
            for(let [fromI, toI, priceI] of flights){
                if(res[fromI] === Infinity){
                    continue
                }
                temp[toI] = Math.min(temp[toI], res[fromI] + priceI)
            }
            res = temp
        }
        
        return res[dst] === Infinity ? -1 : res[dst]

    }
}
