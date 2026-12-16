class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n: number): number[] {
        const dp = Array.from({length: n + 1}, () => 0)
        let offset = 1

        for(let i = 1; i <= n; i++){
            if(offset * 2 === i){
                offset = i
            }
            dp[i] = 1 + dp[i - offset]
        }

        return dp
        
    }
}
