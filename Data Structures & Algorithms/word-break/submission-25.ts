class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s: string, wordDict: string[]): boolean {
        const memo = Array.from({length: s.length }, () => undefined)

        const dfs = (index: number) => {
            if(memo[index] !== undefined){
               return memo[index]
            }

            if(index >= s.length){
                return true
            }

            let res = false
            for(let w of wordDict){
                if(s.slice(index, index + w.length) === w && dfs(index + w.length)){
                    res = true
                }
            }

            return memo[index] = res
        }

        return dfs(0)
    }
}
