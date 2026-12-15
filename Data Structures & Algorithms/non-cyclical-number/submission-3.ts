class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        const visited = new Set()

        while(n !== 1){
            let res = 0
            while(n > 0){
                let digit = n % 10
                n = Math.trunc(n / 10)
                res += digit * digit
            }
            n = res
            if(visited.has(res)) return false
            visited.add(res)
        }

        return true
    }
}
