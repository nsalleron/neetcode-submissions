class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1: string, num2: string): string {
        if ([num1, num2].includes("0")) return "0";
        let res = Array.from({ length: num1.length + num2.length }, () => 0);

        for (let i = num2.length - 1; i >= 0; i--) {
            let numI = parseInt(num2[i]);

            let j = num1.length - 1;
            while (j >= 0) {
                let numJ = parseInt(num1[j]);
                let raw = res[1 + i + j] + numI * numJ;

                let digit = raw % 10;
                res[1 + i + j] = digit;
                res[i + j] = res[i + j] + Math.floor(raw / 10);

                j--;
            }
        }
        
        let start = 0
        while(start < res.length && res[start] === 0){
            start++
        }

        return res.slice(start).join("")
    }
}
