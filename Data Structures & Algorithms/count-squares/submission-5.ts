class CountSquares {
    map = new Map<string,number>()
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
        let count = 0
        let [qx, qy] = point
        for(let [x, y] of this.pts){
            if(Math.abs(qx - x) === Math.abs(qy - y) && qx !== x && qy !== y){
                if(this.map.has(`${qx},${y}`) && this.map.has(`${x},${qy}`)){
                    count += this.map.get(`${qx},${y}`) * this.map.get(`${x},${qy}`)
                }
            }
        }

        return count
    }
}
