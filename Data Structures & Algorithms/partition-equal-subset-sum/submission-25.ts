class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a, b) => a + b, 0);
        if (total % 2 !== 0) return false;

        const memo = Array.from({ length: nums.length }, () =>
            Array.from({ length: total / 2 }, () => undefined),
        );

        const dfs = (index: number, remaining: number) => {
            if (index >= nums.length || remaining < 0) {
                return false;
            }

            if (memo[index][remaining] !== undefined) {
                return memo[index][remaining];
            }

            if (remaining === 0) {
                return true;
            }

            let res = false;
            for (let i = index; i < nums.length; i++) {
                if (dfs(i + 1, remaining - nums[i])) {
                    res = true;
                    break;
                }
            }

            return (memo[index][remaining] = res);
        };

        let t = dfs(0, total / 2);

        console.log({memo})

        return t
    }
}
