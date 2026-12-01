class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a, b) => a + b, 0);
        if (total % 2 !== 0) return false;

        const target = total / 2;
        const dp = Array.from({length: target + 1}, () => false)
        dp[0] = true

        for(let num of nums){
            for(let j = target; j >= num; j--){
                dp[j] = dp[j] || dp[j-num]
            }
        }

        return dp[target]
    }
}
