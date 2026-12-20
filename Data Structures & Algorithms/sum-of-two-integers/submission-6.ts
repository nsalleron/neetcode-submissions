class Solution {
    /**
     * @param {number} a
     * @param {number} b
     * @return {number}
     */
    getSum(a: number, b: number): number {
        let totalSum = 0
        let carry = 0
        for(let i = 0; i < 32; i++){
            let bitA = (a >> i) & 1
            let bitB = (b >> i) & 1

            let sum = bitA ^ bitB ^ carry
            carry = (bitA & bitB) | (bitA & carry) | (bitB & carry)

            totalSum |= (sum << i)
        }

        return totalSum
    }
}
