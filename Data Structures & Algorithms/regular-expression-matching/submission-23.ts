class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {
        const memo = Array.from({length: s.length + 1}, () => Array.from({length: p.length + 1}, () => null ))

        const dfs = (idxS: number, idxP: number) => {
            if(idxP >= p.length){
                return idxS >= s.length
            }
            if(memo[idxS][idxP] !== null){
                return memo[idxS][idxP]
            }
            
            const match = idxS < s.length && (s[idxS] == p[idxP] || p[idxP] === '.')
            if((idxP + 1) < p.length && p[idxP + 1] === '*'){
                return memo[idxS][idxP] = (match && dfs(idxS + 1, idxP) || dfs(idxS, idxP + 2))
            }

            return memo[idxS][idxP] = (match && dfs(idxS + 1, idxP + 1))
        }

        return dfs(0,0)
    }
}
