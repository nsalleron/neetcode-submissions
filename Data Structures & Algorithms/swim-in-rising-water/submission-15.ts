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
        let time = 0;
        const visited = new Set();
        minHeap.enqueue([grid[0][0], 0, 0]);

        while (!minHeap.isEmpty()) {
            const [nodeTime, r, c] = minHeap.dequeue();

            if (r === ROWS - 1 && c === COLS - 1) {
                return Math.max(time, nodeTime);
            }

            visited.add(`${r},${c}`);

            for (let [rP, cP] of directions) {
                const newRow = r + rP;
                const newCol = c + cP;
                if (
                    newRow >= 0 &&
                    newCol >= 0 &&
                    newRow < ROWS &&
                    newCol < COLS &&
                    !visited.has(`${newRow},${newCol}`)
                ) {
                    minHeap.enqueue([grid[newRow][newCol], newRow, newCol]);
                }
            }

            time = Math.max(time, nodeTime);
        }

        return time;
    }
}
