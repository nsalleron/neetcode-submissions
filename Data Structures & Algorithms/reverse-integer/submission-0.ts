class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x: number): number {
        const sign = (x < 0 ? -1 : 1)
        let t: number = sign * Number(Math.abs(x).toString().split('').reverse().join(''))
        if (t < -(2 ** 31) || t > 2 ** 31 - 1) {
    return 0;
}
        return  t
    }
}
