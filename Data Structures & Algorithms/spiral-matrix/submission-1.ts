class Solution {
    /**
     * @param {number[][]}
     * @return {number[]}
     */
    spiralOrder(matrix: number[][]): number[] {
        let top = 0;
        let right = matrix[0].length;
        let left = 0;
        let bottom = matrix.length;
        const output = []
        while(top < bottom && left < right){

            for(let l = left; l < right; l++){
                output.push(matrix[top][l])
            }
            top ++

            for(let t = top; t < bottom; t++){
                output.push(matrix[t][right - 1])
            }
            right --

            if (!(top < bottom && left < right)) break;

            for(let r = right - 1; r >= left; r--){
                output.push(matrix[bottom - 1][r])
            }
            bottom --

            for(let b = bottom - 1; b >= top; b--){
                output.push(matrix[b][left])
            }
            left ++
        }

        return output 

    }
}