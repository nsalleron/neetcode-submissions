class Solution {
    sum: number
    w: number[]
    /**
     * @param {number[]} w
     */
    constructor(w: number[]) {
        this.w = w
        this.sum = w.reduce((a, b) => a + b)
    }

    /**
     * @return {number}
     */
    pickIndex(): number {
        let element = Math.floor(this.sum * Math.random())
        let curSum = 0
        for(let i = 0; i < this.w.length; i++){
            curSum += this.w[i]
            if(curSum > element){
                return i
            }
        }
        return - 1
    }
}

/**
 * Your Solution object will be instantiated and called as such:
 * var obj = new Solution(w)
 * var param_1 = obj.pickIndex()
 */
