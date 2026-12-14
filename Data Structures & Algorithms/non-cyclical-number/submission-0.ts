class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        const visited = new Set()

        while(n !== 1 ) {
            let sum = 0
            while ( n > 0){
                const digit = n % 10
                sum += digit * digit
                n = Math.floor(n / 10)
            }
            n = sum;
            if(visited.has(n)) return false
            visited.add(n)
        }

        return true
    }
}
