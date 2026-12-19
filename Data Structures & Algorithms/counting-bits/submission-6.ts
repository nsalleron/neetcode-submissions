class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n: number): number[] {
        let res = []
        for(let num = 0; num <= n; num++){
            let count = 0
            for(let i = 0; i < 32; i++){
                if(((num >> i) & 1) === 1){
                    count ++
                }
            }
            res.push(count)
        }

        return res
    }
}
