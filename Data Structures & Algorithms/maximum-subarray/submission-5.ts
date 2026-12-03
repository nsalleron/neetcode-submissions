class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let currentMax = 0
        let max = Number.MIN_SAFE_INTEGER
        for( let num of nums){
            currentMax += num
            
            max = Math.max(max, currentMax)

            if(currentMax < 0){
                currentMax = 0
            }
        }

        return max
    }
}
