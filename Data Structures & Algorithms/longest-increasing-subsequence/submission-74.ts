class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const dp = Array.from({ length: nums.length }, () => 1);
        
        for (let i = 0; i < nums.length; i++) {
            for(let j = 0; j < i; j++){
                 if(nums[j] < nums[i]){
                    dp[i] = Math.max(dp[i], dp[j] + 1)
                 }
            }
           
        }


        return Math.max(...dp);
    }
}
