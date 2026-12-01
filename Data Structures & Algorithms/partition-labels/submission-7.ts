class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(S: string): number[] {
        let lastIndex = {}
        for(let i = 0;  i < S.length; i++){
            lastIndex[S[i]] = i
        }

        const res = []
        let size = 0
        let end = 0
        for(let i = 0; i < S.length; i++){
            size ++
            end = Math.max(end, lastIndex[S[i]])

            if(end === i){
                res.push(size)
                size = 0
            }
        }

        return res
    }
}
