class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        let tmp = [0,0,0]
        const [aj, bj, cj] = target

        for(let [a, b, c] of triplets){
            if(a > aj || b > bj || c > cj){
                continue
            }

            const [ai, bi, ci] = [
                Math.max(a, tmp[0]),
                Math.max(b, tmp[1]),
                Math.max(c, tmp[2])
            ]
            tmp = [ai, bi, ci]

            if(ai === aj && bi === bj && ci === cj){
                return true
            }

        }

        return false

    }
}
