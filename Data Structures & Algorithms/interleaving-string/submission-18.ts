class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        if(s1.length + s2.length !== s3.length) return false

        const memo = Array.from({length: s1.length + 1}, () => Array.from({length: s2.length + 1}, () => undefined))
        const dfs = (idx1: number, idx2: number) => {
            const currentIndex = idx1 + idx2

            if(currentIndex >= s3.length){
                return currentIndex === s3.length
            }
           

            if(memo[idx1][idx2] !== undefined){
                return memo[idx1][idx2]
            }

            let res = false 
            if(s1[idx1] === s3[currentIndex]){
                res = dfs(idx1 + 1, idx2)
            }
            if (!res && s2[idx2] === s3[currentIndex]){
                res = dfs(idx1, idx2 + 1)
            }  
            return memo[idx1][idx2] = res
            
        }

        return dfs(0,0)
        


    }
}
