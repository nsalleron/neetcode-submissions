class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1: string, num2: string): string {
        let sum1 = BigInt(0)
        for(let i = 0; i < num1.length; i++){
            const exposant = (i === 0 ? BigInt(1) : BigInt(10) ** BigInt(i))
            const convert = (num1[num1.length - i - 1].charCodeAt(0) - 48 )

            sum1 += exposant * BigInt(convert)
        }


        let sum2 = BigInt(0)
        for(let i = 0; i < num2.length; i++){
            const exposant = (i === 0 ? BigInt(1) : BigInt(10) ** BigInt(i))
            const convert = (num2[num2.length - i - 1].charCodeAt(0) - 48 )

            sum2 += exposant * BigInt(convert)
        }

        return `${sum1 * sum2}`
    }
}
