class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s: string, t: string): number {
        const memo = Array.from({length: s.length}, () => Array.from({length: t.length}))
        const dfs = (idxS: number, idxT: number) => {
            if(s.length - idxS < t.length - idxT){
                return 0
            }
            if(idxT >= t.length || idxS >= s.length){
                return 1
            }

            if(memo[idxS][idxT] !== undefined){
                return memo[idxS][idxT]
            }

            let res = dfs(idxS+1, idxT)
            if(s[idxS] === t[idxT]){
                res += dfs(idxS+1, idxT+1) 
            }

            return memo[idxS][idxT] = res 
        }

        return dfs(0,0)
    }
}
