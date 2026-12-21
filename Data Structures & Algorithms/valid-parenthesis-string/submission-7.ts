class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    checkValidString(s: string): boolean {
        let minOpen = 0
        let maxOpen = 0

        for(let c of s){
            if(c === '('){
                minOpen ++
                maxOpen ++
            } else if (c === ')'){
                minOpen --
                maxOpen --
            } else {
                minOpen --
                maxOpen ++
            }

            if(minOpen < 0){
                minOpen = 0
            }

            if(maxOpen < 0){
                return false
            }
        }
        return minOpen === 0
    }
}
