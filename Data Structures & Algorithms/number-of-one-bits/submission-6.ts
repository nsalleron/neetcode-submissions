class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n: number): number {
        let sum = 0
        for(let i = 0; i < 32; i++){
            const bit = n >> i & 1
            if(bit)
                sum++
        }
        return sum
    }
}
