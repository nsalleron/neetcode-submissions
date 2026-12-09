class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const memo = Array.from({ length: nums.length }, () => new Object());

        const dfs = (index: number, sum: number) => {
            if (index === nums.length) {
                if (sum === target) {
                    return 1;
                }
                return 0;
            }

            if(memo[index][sum] !== undefined){
                return memo[index][sum]
            }

            return memo[index][sum] = dfs(index + 1, sum + nums[index]) + dfs(index + 1, sum - nums[index]);
        };

        
        return dfs(0, 0);
    }
}
