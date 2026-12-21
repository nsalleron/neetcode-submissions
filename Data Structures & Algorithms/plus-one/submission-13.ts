class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits: number[]): number[] {
        digits = digits.reverse()

        let carry = 0
        digits[0] += 1
        for(let i = 0; i < digits.length; i++){
            digits[i] = digits[i] + carry
            if(digits[i] > 9){
                digits[i] = digits[i] % 10
                carry = 1
            } else {
                carry = 0
            }
        }

        if(carry){
            digits.push(1)
        }

        return digits.reverse()

    }
}
