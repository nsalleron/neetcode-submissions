class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits: number[]): number[] {
        let carry = false
        for(let i = digits.length - 1; i >= 0; i-- ){
            if(digits[i] < 9){
                digits[i] += 1
                return digits
            }
            digits[i] = 0
            carry = true
        }

        if(carry){
            digits.unshift(1)
        }

        return digits
    }
}
