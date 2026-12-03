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

            
            tmp = [
                Math.max(a, tmp[0]),
                Math.max(b, tmp[1]),
                Math.max(c, tmp[2])
            ]

            if(tmp[0] === aj && tmp[1] === bj && tmp[2] === cj){
                return true
            }

        }

        return false

    }
}
