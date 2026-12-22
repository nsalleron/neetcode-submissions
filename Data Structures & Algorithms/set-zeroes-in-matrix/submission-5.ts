class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const colSet = new Set()
        const rowSet = new Set()

        for(let r = 0; r < matrix.length; r++){
            for(let c = 0; c < matrix[0].length; c++){
                if(matrix[r][c] === 0){
                    rowSet.add(r)
                    colSet.add(c)
                }
            }
        }

        for(let r = 0; r < matrix.length; r++){
            for(let c = 0; c < matrix[0].length; c++){
                if(colSet.has(c) || rowSet.has(r)){
                    matrix[r][c] = 0
                }
            }
        }
    }
}
