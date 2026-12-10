class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a,b) => a + b, 0)
        if(total % 2 !== 0) return false
        const target = total / 2

        const memo = Array.from({length: nums.length}, () => Array.from({length: target}, () => undefined))

        const dfs = (index: number, target: number) => {
            if(index >= nums.length){
                return false
            }
            if(target === 0){
                return true
            }
            if(memo[index][target] !== undefined){
                return memo[index][target]
            }

            let res = false
            for(let i = index; i < nums.length; i++){
                if(dfs(i + 1, target - nums[i])){
                    res = true
                    break
                }
            }

            return memo[index][target] = res
        }

        return dfs(0, target)
    }
}
