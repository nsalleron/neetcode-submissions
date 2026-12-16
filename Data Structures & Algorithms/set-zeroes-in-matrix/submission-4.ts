class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const ROWS = matrix.length
        const COLS = matrix[0].length

        const rowSet = new Set()
        const colSet = new Set()

        for(let r = 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
                if(matrix[r][c] == 0){
                    rowSet.add(r)
                    colSet.add(c)
                }
            }
        }

        for(let r = 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
                if(colSet.has(c) || rowSet.has(r)){
                    matrix[r][c] = 0
                }
            }
        }
    }
}
