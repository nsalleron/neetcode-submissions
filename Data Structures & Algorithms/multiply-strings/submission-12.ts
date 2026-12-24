class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1: string, num2: string): string {
        const res = Array.from({ length: num1.length + num2.length }, () => 0);

        
        let carry = 0;
        for (let i = num1.length - 1; i >= 0; i--) {
            for (let j = num2.length - 1; j >= 0; j--) {
                let sum = res[i + j + 1] + parseInt(num1[i]) * parseInt(num2[j]);
                res[i + j + 1] = sum % 10;
                res[i + j] += Math.floor(sum / 10);
            }
        }

        let index = 0;
        for (let i = 0; i < res.length; i++) {
            index = i;
            if (res[i] !== 0) {
                break;
            }
            
        }

        return res.slice(index).join("");
    }
}
