class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        const paddedNums = [1, ...nums, 1];

        const memo = Array.from({ length: paddedNums.length + 1 }, () =>
            Array.from({ length: paddedNums.length + 1 }, () => -1),
        );

        const dfs = (l: number, r: number) => {
            if(l > r){
                return 0
            }
            if (memo[l][r] !== -1) {
                return memo[l][r];
            }

            let res = 0;

            for (let i = l; i <= r; i++) {
                const pop = paddedNums[l - 1] * paddedNums[i] * paddedNums[r + 1];
                const allPop = pop + dfs(l, i - 1) + dfs(i + 1, r)
                res = Math.max(res, allPop);
            }

            return (memo[l][r] = res);
        };

        return dfs(1, paddedNums.length - 2);
    }
}
