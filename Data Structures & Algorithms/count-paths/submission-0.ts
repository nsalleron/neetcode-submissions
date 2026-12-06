class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        let prevRow = Array.from({length: n}, () => 0)


        // ROWS = m
        // COLS = n

        // 21,15,10, 6, 3, 1
        //  6, 5, 4, 3, 2, 1
        //  1, 1, 1, 1, 1, 1
        //  0, 0, 0, 0, 0, 0

        for(let i = m - 1; i >= 0; i--){
            const currentRow = Array.from({length: n}, () => 0)
            currentRow[n - 1] = 1

            for(let j = n - 2; j >= 0; j--){
                currentRow[j] = currentRow[j + 1] + prevRow[j]
            }

            prevRow = currentRow
        }
        return prevRow[0]

    }
}
