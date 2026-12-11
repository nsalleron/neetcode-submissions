class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums: number[]): number {
        let res = 0
        let l = 0
        let r = 0
        
        while(r < nums.length - 1){
            let faresth = 0
            for(let j = l; j <= r; j++){
                faresth = Math.max(faresth, j + nums[j])
            }
            l = r + 1
            r = faresth
            res ++
        }

        return res
    }
}
