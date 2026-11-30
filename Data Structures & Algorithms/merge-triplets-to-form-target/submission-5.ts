class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        let combine = [-1, -1, -1];
        for (let triplet of triplets) {
            if (triplet[0] > target[0] || triplet[1] > target[1] || triplet[2] > target[2]) {
                continue;
            }

            combine = [
                Math.max(triplet[0], combine[0]),
                Math.max(triplet[1], combine[1]),
                Math.max(triplet[2], combine[2]),
            ]

            if(combine[0] === target[0] && combine[1] === target[1] && combine[2] === target[2]){
                return true
            }
        }

        return false
    }
}
