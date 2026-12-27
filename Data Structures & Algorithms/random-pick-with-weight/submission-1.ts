class Solution {
    private prefix: number[];
    /**
     * @param {number[]} w
     */
    constructor(w: number[]) {
        this.prefix = [0];
        for (let i = 0; i < w.length; i++) {
            this.prefix.push(this.prefix[this.prefix.length - 1] + w[i]);
        }
    }

    /**
     * @return {number}
     */
    pickIndex(): number {
        const total = this.prefix[this.prefix.length - 1];
        const target = total * Math.random()
        let l = 1
        let r = this.prefix.length
        while(l < r){
            const mid = (l + r) >> 1;
            if(this.prefix[mid] <= target){
                l = mid + 1
            } else {
                r = mid
            }
        }

        return l - 1
    }
}

/**
 * Your Solution object will be instantiated and called as such:
 * var obj = new Solution(w)
 * var param_1 = obj.pickIndex()
 */
