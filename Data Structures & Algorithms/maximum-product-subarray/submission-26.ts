class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums: number[]): number {
        let currMin = 1
        let currMax = 1
        let res = nums[0]
        
        for(let n of nums){
            if(n === 0){
                currMax = 1
                currMin = 1
            }

            let tmp = currMax * n
            currMax = Math.max(currMax * n, currMin * n, n)
            currMin = Math.min(tmp, currMin * n, n)
            res = Math.max(currMax, currMin, res)
        }

        return res

    }
}
