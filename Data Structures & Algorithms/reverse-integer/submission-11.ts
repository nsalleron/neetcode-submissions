class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x: number): number {
        let MAX = 2 ** 31
        let MIN = - (2**31)

        let res = 0
        while(x != 0){
            let digit = x % 10
            x = Math.trunc(x / 10)

            if(res > Math.trunc(MAX / 10) || res === Math.trunc(MAX / 10) && digit > MAX % 10){
                return 0
            }
            if(res < Math.trunc(MIN / 10) || res === Math.trunc(MIN / 10) && digit < MIN % 10){
                return 0
            }

            res = res * 10 + digit
        }
        return res 
    }
}
