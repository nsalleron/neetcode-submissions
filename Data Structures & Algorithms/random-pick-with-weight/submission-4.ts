class Solution {
    sum: number
    prefix: number[]
    /**
     * @param {number[]} w
     */
    constructor(w: number[]) {
        this.prefix = []
        for(let weigth of w){
            let currentWeight = (this.prefix[this.prefix.length - 1] ?? 0) + weigth
            this.prefix.push(currentWeight)
        }
        this.sum = this.prefix[this.prefix.length - 1]

        console.log({sum: this.sum, prefix: this.prefix})
    }

    /**
     * @return {number}
     */
    pickIndex(): number {
        const tirage = this.sum * Math.random()
        let l = 0
        let r = this.prefix.length - 1

        while(l < r){
            const m = Math.floor((l + r) / 2)

            if(tirage < this.prefix[m]){
                r = m
            } else {
                l = m + 1
            }
        }

        return l
    }
}

/**
 * Your Solution object will be instantiated and called as such:
 * var obj = new Solution(w)
 * var param_1 = obj.pickIndex()
 */
