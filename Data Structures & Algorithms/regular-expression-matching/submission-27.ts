class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {

        const memo = Array.from({length: s.length + 1}, () => Array.from({length: p.length + 1}, () => undefined))

        const dfs = (sIdx: number, pIdx: number) => {
            if(pIdx === p.length){
                return sIdx === s.length
            }
            if(memo[sIdx][pIdx] !== undefined){
                return memo[sIdx][pIdx]
            }

            const match = sIdx < s.length && (s[sIdx] === p[pIdx] || p[pIdx] === '.')
            if((pIdx + 1) < p.length && p[pIdx + 1] === '*'){
                return memo[sIdx][pIdx] = (match && dfs(sIdx + 1, pIdx) || dfs(sIdx, pIdx + 2))
            }

            return memo[sIdx][pIdx] = (match && dfs(sIdx + 1, pIdx + 1))
        }

        return dfs(0, 0)
    }
}
