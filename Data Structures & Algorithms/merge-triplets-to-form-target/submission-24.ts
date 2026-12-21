class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        const max = Math.max;

        let [ta, tb, tc] = target;

        let res = [0, 0, 0];

        for (let [ca, cb, cc] of triplets) {
            if (ca > ta || cb > tb || cc > tc){
                continue
            }

            res = [max(ca, res[0]), max(cb, res[1]), max(cc, res[2])];

            if (res[0] === ta && res[1] == tb && res[2] === tc) {
                return true;
            }
        }

        return false;
    }
}
