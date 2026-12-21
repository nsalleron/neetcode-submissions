class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        
        const max = Math.max

        let [ta, tb, tc ] = target
        if(triplets.length === 1) {
            return triplets[0][0] === ta && triplets[0][1] === tb && triplets[0][2] === tc
        }

        let ca = 0, cb = 0, cc = 0

        triplets = triplets.filter(([a, b, c]) => {
           if(a > ta || b > tb || c > tc){
                return false
            } 
            return true
        })

        for(let i = 0; i < triplets.length - 1; i++){
            let [aI, bI, cI] = triplets[i]
            let [aJ, bJ, cJ] = triplets[i + 1]

            ca = max(ca, aI, aJ)
            cb = max(cb, bI, bJ)
            cc = max(cc, cI, cJ)
        }

        return ca === ta && cb === tb && cc === tc
    }
}
