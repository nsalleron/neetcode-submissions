class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1: string, num2: string): string {
        if ([num1, num2].includes("0")) return "0";

        const res = Array.from({ length: num1.length + num2.length }, () => 0);

        num1 = num1.split("").reverse().join("")
        num2 = num2.split("").reverse().join("")

        for(let i = 0; i <  num1.length; i++){
            for(let j = 0; j < num2.length; j++){
                let digit = parseInt(num1[i]) * parseInt(num2[j])


                res[i + j] += digit
                res[i + j + 1] += Math.floor(res[i + j] / 10)
                res[i + j] = res[i + j] % 10 
            }
        }

        res.reverse()
        let start = 0
        while(start < res.length && res[start] === 0){
            start++
        }

        return res.slice(start).join("")

    }
}
