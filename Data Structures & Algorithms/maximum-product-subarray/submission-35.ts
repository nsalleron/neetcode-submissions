class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums: number[]): number {
        let currentMax = 1
        let currentMin = 1
        let res = nums[0]

        for(let n of nums){
            if(n === 0){
                currentMax = 1
                currentMin = 1
            }

            const tmp = currentMax * n
            currentMax = Math.max(currentMax * n, currentMin * n, n)
            currentMin = Math.min(tmp, currentMin * n, n)
            

            res = Math.max(res, currentMax, currentMin)
        }

        return res
    }
}
