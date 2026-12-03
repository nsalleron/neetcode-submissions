class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums: number[]): number[][] {
        const res = []
        const dfs = (index, perms) => {
            if(index === nums.length - 1){
                return res.push([...perms])
            }

            for(let i = index; i < nums.length; i ++){
                [perms[i], perms[index]] = [perms[index], perms[i]];
                dfs(index + 1, perms);
                [perms[i], perms[index]] = [perms[index], perms[i]];
            }
        }

           dfs(0, [...nums])

        return res
    }
}
