class CountSquares {
    map: Map<string, number> = new Map();
    pts = []
    constructor() {}

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point: number[]): void {
        this.map.set(`${point[0]},${point[1]}`, (this.map.get(`${point[0]},${point[1]}`) || 0) + 1);
        this.pts.push(point)
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point: number[]): number {
        let res = 0;
        for (let [x, y] of this.pts) {
            if (Math.abs(x - point[0]) === Math.abs(y - point[1]) && x !== point[0] && y !== point[1]) {
                if (this.map.has(`${point[0]},${y}`) && this.map.has(`${x},${point[1]}`)) {
                    res += (this.map.get(`${point[0]},${y}`)) * (this.map.get(`${x},${point[1]}`)!);
                }
            }
        }

        return res;
    }
}
