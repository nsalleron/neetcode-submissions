class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s: string, wordDict: string[]): boolean {
        const memo = Array.from({length: s.length + 1}, () => undefined)

        const dfs = (idxS: number) => {

            if(idxS >= s.length){
                return true
            }
            if(memo[idxS] !== undefined){
                return memo[idxS]
            }

            for(let w of wordDict){
                if(s.slice(idxS, idxS + w.length) === w){
                    if(dfs(idxS + w.length)){
                        let res = true
                        return memo[idxS] = res
                    }
                }
            }

            return memo[idxS] = false

        }

        return dfs(0)
    }
}
