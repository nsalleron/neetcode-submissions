class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    checkValidString(s: string): boolean {
        let minOpen = 0
        let maxOpen = 0
        let i = 0
        while( i !== s.length){
            if(s[i] === '('){
                minOpen ++ 
                maxOpen ++
            } else if (s[i] === ')'){
                minOpen --
                maxOpen --
            } else {
                minOpen --
                maxOpen ++
            }

            if(maxOpen < 0){
                return false
            }
            if(minOpen < 0){
                minOpen = 0
            }

            i++
        }

        return minOpen === 0 
    }
}
