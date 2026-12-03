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

            tmp[0] = Math.max(a, tmp[0])
            tmp[1] = Math.max(b, tmp[1])
            tmp[2] = Math.max(c, tmp[2])

            const [ai, bi, ci] = tmp

            if(ai === aj && bi === bj && ci === cj){
                return true
            }
        }

        return false

    }
}
