class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n: number): number[] {
        const output = []
        for(let i = 0; i <= n; i++){
            let count = 0
            let n = i
            while(n > 0){
                if((n & 1) === 1){
                    count ++
                }
                n = n >> 1
            }
            output.push(count)
        }
        return output
    }
}
