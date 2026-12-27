class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1: string, num2: string): string {
        const res = Array.from({length: num1.length + num2.length}, () => 0)
        for(let i = num1.length - 1; i >=0; i--){
            for(let j = num2.length - 1; j >= 0; j--){
                let full = res[i + j + 1] + parseInt(num1[i]) * parseInt(num2[j])
                let dec = Math.trunc(full / 10)

                res[i + j + 1] = full % 10
                res[i + j] = res[i+j] + dec
            }
        }

        let i = 0
        while(res[i] === 0){
            i++
        }

        return i === res.length ? "0" : res.slice(i).join('')
    }
}
