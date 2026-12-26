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
        minHeap.enqueue([grid[0][0], 0, 0]);
        let time = 0;

        while (!minHeap.isEmpty()) {
            const [val, x, y] = minHeap.dequeue();

            time = Math.max(time, val)
            visited.add(`${x},${y}`);

            if (x === ROWS - 1 && y === COLS - 1) {
                return time
            }

            for (let [rP, cP] of directions) {
                const newRow = x + rP;
                const newCol = y + cP;

                if (
                    newRow >= 0 &&
                    newCol >= 0 &&
                    newRow < ROWS &&
                    newCol < COLS &&
                    !visited.has(`${newRow},${newCol}`)
                ) {
                    minHeap.enqueue([grid[newRow][newCol], newRow, newCol])
                }
            }
        }

        return time
    }
}
