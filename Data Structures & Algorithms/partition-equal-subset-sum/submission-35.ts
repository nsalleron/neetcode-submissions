class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const sum = nums.reduce((a, b) => a + b, 0);
        if (sum % 2 !== 0) return false;
        const total = sum / 2;

        const dp = Array.from({length: total + 1}, () => false)
        dp[0] = true

        for(let num of nums){
            for(let j = total; j >= num; j--){
                dp[j] = dp[j] || dp[j - num]
            }
        }

        return dp[total]

    }
}
