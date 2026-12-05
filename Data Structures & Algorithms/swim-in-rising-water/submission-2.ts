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

        let t = 0;
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        minHeap.enqueue([grid[0][0], 0, 0]);
        const endKey = `${grid.length - 1},${grid[0].length - 1}`;

        while (!minHeap.isEmpty()) {
            const [time, r, c] = minHeap.dequeue();
            const key = `${r},${c}`;

            if (r === ROWS - 1 && c === COLS - 1) {
                return time;
            }

            if (res[key]) {
                continue;
            }

            res[key] = t;

            for (let [rP, cP] of directions) {
                const newR = r + rP;
                const newC = c + cP;

                const newKey = `${newR},${newC}`;

                if (
                    newR < 0 ||
                    newC < 0 ||
                    newR >= ROWS ||
                    newC >= COLS ||
                    res[newKey] !== undefined
                ) {
                    continue;
                }

                minHeap.enqueue([Math.max(time, grid[newR][newC]), newR, newC]);
            }
        }

        return res[endKey];
    }
}
