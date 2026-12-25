class CountSquares {
    map = new Map<string, number>()
    pts = []

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point: number[]): void {
        this.map.set(`${point[0]},${point[1]}`, (this.map.get(`${point[0]},${point[1]}`) || 0) + 1)
        this.pts.push(point)
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point: number[]): number {
        const [qx, qy] = point
        let count = 0
        for(let i = 0; i < this.pts.length; i++){
            const [x, y] = this.pts[i]
            if(Math.abs(qx - x) === Math.abs(qy - y) && (qx !== x && qy !== y)){
                count += (this.map.get(`${qx},${y}`) || 0) * (this.map.get(`${x},${qy}`) || 0)
            }
        }

        return count
    }
}
