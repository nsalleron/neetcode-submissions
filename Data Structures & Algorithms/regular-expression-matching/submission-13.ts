class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {
        const memo = Array.from({length: s.length + 1},  () => Array.from({length: p.length + 1}, () => -1))

        const dfs = (idxS: number, idxP: number) => {
            if(idxS >= s.length && idxP >= p.length){
                return true
            }
            // if(idxS >= s.length){
            //     //console.log({s:s[idxS], p:p[idxP]})
            //     return idxP + 1 === p.length - 1 // false?
            // }

            if (idxP >= p.length) {
                return false
            }
            
            if(memo[idxS][idxP] !== -1){
                return memo[idxS][idxP]
            }

            const match = idxS < s.length && (s[idxS] === p[idxP] || p[idxP] === '.')
            if(idxP + 1 < p.length && p[idxP + 1] === '*' ){
                return memo[idxS][idxP] = (dfs(idxS, idxP + 2) || match && dfs(idxS + 1, idxP))
            }

            return memo[idxS][idxP] = (match && dfs(idxS + 1, idxP + 1))
        }

        return dfs(0,0)



    }
}
