class Solution {
    private prefix: number[];
    private total = 0
    /**
     * @param {number[]} w
     */
    constructor(w: number[]) {
        this.prefix = [];
        let sum = 0
        for(let weight of w){
            sum += weight
            this.prefix.push(sum)
        }
        this.total = sum
    }

    /**
     * @return {number}
     */
    pickIndex(): number {
        const target = this.total * Math.random()
        let l = 0
        let r = this.prefix.length
        while(l < r){
            const mid = (l + r) >> 1;
            if(this.prefix[mid] <= target){
                l = mid + 1
            } else {
                r = mid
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
