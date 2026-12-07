class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s: string): number {
        const memo = new Map()
        memo.set(s.length, 1)

        const dfs = (index: number) => {
            if(memo.has(index)){
                return memo.get(index)
            }

            if(s[index] === '0'){
                return 0
            }

            
            let res = dfs(index + 1)

            if(index + 1 < s.length && (s[index] === '1' || (s[index] === '2' && s[index + 1] <='6'))){
                res += dfs(index + 2)
            }

            memo.set(index, res)
            return res
        }

        
        return dfs(0)

    }
}
