class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        const visited = new Set()

        while(n !== 1){
            let res = n
            let sum = 0
            while(res !== 0){
                let digit = res % 10
                sum += digit ** 2
                res = Math.trunc(res / 10)
            }


            if(visited.has(sum)) return false
            visited.add(sum)
            n = sum
        }

        return true
    }
}
