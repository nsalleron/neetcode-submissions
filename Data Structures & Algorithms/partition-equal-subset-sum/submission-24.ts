class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a, b) => a + b, 0);
        if (total % 2 !== 0) return false;

        const memo = Array.from({ length: nums.length + 1 }, () =>
            Array.from({ length: (total / 2) + 1 }, () => false),
        );

        for(let i = 0; i < nums.length; i++){
            memo[i][0] = true
        }

        for(let i = nums.length - 1; i >= 0; i--){
            for(let remaining = 1; remaining <= total / 2; remaining ++){
                const skip = memo[i + 1][remaining]
                const take = remaining >= nums[i] ? memo[i + 1][remaining - nums[i]] : false

                memo[i][remaining] = skip || take
            }
        }

        return memo[0][total/2]
    }
}
