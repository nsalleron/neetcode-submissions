class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n: number): number[] {
        const dp = new Array(n + 1).fill(0)
        let offset = 1

        for(let i = 1; i <= n; i++){
            if(offset * 2 == i){
                offset = i
            }
            dp[i] = 1 + dp[i - offset]
        }

        return dp
        // 0  => 0 0 0 0
        // 1  => 0 0 0 1
        // 2  => 0 0 1 0
        // 3  => 0 0 1 1
        // 4  => 0 1 0 0
        // 5  => 0 1 0 1
        // 6  => 0 1 1 0
        // 7  => 0 1 1 1
        // 8  => 1 0 0 0
    }
}
