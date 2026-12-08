class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        const [ai, bi, ci] = target
        
        let res = undefined

        for(let [aj, bj, cj] of triplets){
            if(aj > ai || bj > bi || cj > ci){
                continue
            }

            if(res === undefined){
                res = [aj, bj, cj]
                continue
            }

            res = [
                Math.max(res[0], aj),
                Math.max(res[1], bj),
                Math.max(res[2], cj)
            ]
        }

        return res === undefined ? false : res[0] === ai && res[1] === bi && res[2] == ci
    }
}
