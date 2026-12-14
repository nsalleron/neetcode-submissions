class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits: number[]): number[] {
        let carry = 0

        digits[digits.length - 1] = digits[digits.length - 1] + 1

        for(let i = digits.length - 1; i >= 0; i--){
            if(carry){
                digits[i] = digits[i] + 1
                carry = 0
            }

            if(digits[i] === 10){
                carry = 1
                digits[i] = 0
            }

        }
        if(carry){
            if(digits[0] === 0 || digits[0] === 9){
                digits[0] = 0
                digits.unshift(1)
            } else {
                digits[0] = digits[0] + 1
            }
        }

        return digits
    }
}
