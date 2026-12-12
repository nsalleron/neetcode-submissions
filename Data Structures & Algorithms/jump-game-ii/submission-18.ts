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
            let farest = 0
            for(let j = l; j <= r; j++){
                farest = Math.max(farest, j + nums[j])
            }

            l = r + 1
            r = farest

            res++ 
        }

        return res
    }
}
