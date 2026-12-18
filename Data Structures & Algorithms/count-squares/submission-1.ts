class CountSquares {
    map: Map<string, number> = new Map();
    constructor() {}

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point: number[]): void {
        this.map.set(`${point[0]},${point[1]}`, (this.map.get(`${point[0]},${point[1]}`) || 0) + 1);
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point: number[]): number {
        let res = 0;
        for (let [k, v] of this.map.entries()) {
            const [x, y] = k.split(",").map((e) => Number(e));
            if (Math.abs(x - point[0]) === Math.abs(y - point[1]) && x !== point[0] && y !== point[1]) {
                if (this.map.has(`${point[0]},${y}`) && this.map.has(`${x},${point[1]}`)) {
                    res += (this.map.get(`${point[0]},${y}`)!) * (this.map.get(`${x},${point[1]}`)!) * v;
                }
            }
        }

        return res;
    }
}
