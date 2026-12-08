class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid: number[][]): number {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        const visited = new Set();
        let level = 0;
        minHeap.enqueue([grid[0][0], 0, 0]); //t, r, c
        visited.add(`${0}${0}`);

        while (!minHeap.isEmpty()) {
            const [waterLevel, r, c] = minHeap.front();

            if (waterLevel <= level) {
                minHeap.dequeue()

                if (r === ROWS - 1 && c === COLS - 1) {
                    return Math.max(level, waterLevel);
                }

                visited.add(`${r}${c}`);
                for (let [rP, cP] of directions) {
                    const newRow = r + rP;
                    const newCol = c + cP;

                    if (
                        newRow >= 0 &&
                        newRow < ROWS &&
                        newCol >= 0 &&
                        newCol < COLS &&
                        !visited.has(`${newRow}${newCol}`)
                    ) {
                        const newLevel = grid[newRow][newCol];

                        minHeap.enqueue([newLevel, newRow, newCol]);
                    }
                }
            }
            level = Math.max(level, waterLevel);
        }
        return level;
    }
}
