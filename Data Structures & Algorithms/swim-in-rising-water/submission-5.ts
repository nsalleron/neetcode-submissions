class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid: number[][]): number {
        const res = {};

        const ROWS = grid.length;
        const COLS = grid[0].length;
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const visited = new Set<string>();
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        minHeap.enqueue([grid[0][0], 0, 0]);
        visited.add(`0,0`);

        while (!minHeap.isEmpty()) {
            const [time, r, c] = minHeap.dequeue();

            if (r === ROWS - 1 && c === COLS - 1) {
                return time;
            }


            for (let [rP, cP] of directions) {
                const newR = r + rP;
                const newC = c + cP;

                const newKey = `${newR},${newC}`;

                if (
                    newR < 0 ||
                    newC < 0 ||
                    newR >= ROWS ||
                    newC >= COLS ||
                    visited.has(newKey)
                ) {
                    continue;
                }
                visited.add(newKey);
                minHeap.enqueue([Math.max(time, grid[newR][newC]), newR, newC]);
            }
        }

        return 0;
    }
}
