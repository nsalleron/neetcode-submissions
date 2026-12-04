class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums: number[]): number {
        let currentMax = 1
        let currentMin = 1
        let res = nums[0]

        for(let num of nums){
            if(num === 0){
                currentMax = 1
                currentMin = 1
            }

            const tmp = currentMax * num
            currentMax = Math.max(currentMax * num, currentMin * num, num)
            currentMin = Math.min(tmp, currentMin * num, num)


            res = Math.max(currentMax, currentMin, res)
            // console.log({currentMax, currentMin, tmp, res})
        }

        return res
    }
}
