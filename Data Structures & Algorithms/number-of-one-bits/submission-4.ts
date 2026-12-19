class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n: number): number {
        let count = 0
        while(n > 0){
            const bitA = ( n ) & 1
            if(bitA) count ++
            n = n >> 1
        }
        return count
    }
}
