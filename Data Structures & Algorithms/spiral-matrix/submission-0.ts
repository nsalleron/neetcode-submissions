enum Direction {
    RIGHT,
    BOTTOM,
    LEFT,
    TOP,
}
class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix: number[][]): number[] {
        let top = 0;
        let right = matrix[0].length - 1;
        let left = 0;
        let bottom = matrix.length - 1;

        let output = [];
        while (top <= bottom && left <= right) {
            for (let c = left; c <= right; c++) {
                output.push(matrix[top][c]);
            }
            top++;

            for (let r = top; r <= bottom; r++) {
                output.push(matrix[r][right]);
            }
            right--;

            if (!(left <= right && top <= bottom)) {
                break;
            }

            for (let i = right; i >= left; i--) {
                output.push(matrix[bottom][i]);
            }
            bottom--;
            for (let i = bottom; i >= top; i--) {
                output.push(matrix[i][left]);
            }
            left++;
        }

        return output;
    }
}
