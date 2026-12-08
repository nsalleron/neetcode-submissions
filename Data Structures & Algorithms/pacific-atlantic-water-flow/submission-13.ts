class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights: number[][]): number[][] {
        const ROWS = heights.length;
        const COLS = heights[0].length;
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];
        const pac = new Set<string>();
        const atl = new Set<string>();

        const dfs = (r: number, c: number, zone: Set<string>) => {
            let key = `${r},${c}`;
            zone.add(key);

            for (let [rP, cP] of directions) {
                const newRow = r + rP;
                const newCol = c + cP;

                const newKey = `${newRow},${newCol}`;
                if (
                    newRow >= 0 &&
                    newCol >= 0 &&
                    newRow < ROWS &&
                    newCol < COLS &&
                    !zone.has(newKey) &&
                    heights[r][c] <= heights[newRow][newCol]
                ) {
                    dfs(newRow, newCol, zone);
                }
            }
        };

        for (let r = 0; r < ROWS; r++) {
            dfs(r, 0, pac);
            dfs(r, COLS - 1, atl);
        }

        for (let c = 0; c < COLS; c++) {
            dfs(0, c, pac);
            dfs(ROWS - 1, c, atl);
        }

        const res = [];
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (pac.has(`${r},${c}`) && atl.has(`${r},${c}`)) {
                    res.push([r, c]);
                }
            }
        }
        return res;
    }
}
