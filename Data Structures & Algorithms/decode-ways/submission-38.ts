class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s: string): number {
        let dp2 = 0
        let dp1 = 1

        for(let i = s.length - 1; i >= 0; i--){
            let res = 0
            if(s[i] !== '0') {
                res = dp1
                if(i + 1 < s.length && ( s[i] === '1' || s[i] === '2' && s[i + 1] <= '6')){
                    res += dp2
                }
            }

            dp2 = dp1
            dp1 = res
        }

        return dp1
    }
}
