class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums: number[]): number {
        let l = 0
        let r = 0

        let res = 0
        while(r < nums.length - 1){
            let farest = 0
            for(let i = l; i <= r; i++){
                farest = Math.max(farest, i + nums[i])
            }

            l = r + 1
            r = farest
            res ++
        }

        return res 
            
    }
}
