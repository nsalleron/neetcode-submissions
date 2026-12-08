class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        const [ai, bi, ci] = target
        
        let res = [0,0,0]

        for(let [aj, bj, cj] of triplets){
            if(aj > ai || bj > bi || cj > ci){
                continue
            }

            res = [
                Math.max(res[0], aj),
                Math.max(res[1], bj),
                Math.max(res[2], cj)
            ]

            if(res[0] === ai && res[1] === bi && res[2] == ci){
                return true
            }
        }

        return false
    }
}
