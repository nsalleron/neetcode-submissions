class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const res = []
        const part = []
        const dfs = (index: number, remaining: number) => {
            if(index === nums.length){
                return 
            }

            if(remaining < 0){
                return 
            }

            if(remaining === 0){
                return res.push([...part])
            }

            for(let i = index; i < nums.length; i++){
                if(remaining - nums[i] >= 0){
                    part.push(nums[i])
                    dfs(i, remaining - nums[i])
                    part.pop()
                }
            }


        }

        dfs(0, target)

        return res
    }
}
