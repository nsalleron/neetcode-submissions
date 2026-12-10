class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const memo = Array.from({length: text1.length}, () => Array.from({length: text2.length}, () => undefined))

        const dfs = (index1: number, index2: number) => {
            if(index1 === text1.length || index2 === text2.length){
                return 0
            }
            if(memo[index1][index2] !== undefined){
                return memo[index1][index2]
            }
            if(text1[index1] == text2[index2]){
                return memo[index1][index2] = dfs(index1 + 1, index2 + 1) + 1
            }
            
            return memo[index1][index2] = Math.max(dfs(index1 , index2 + 1), dfs(index1 + 1 , index2))
        }   

        return dfs(0,0)
    }
}
