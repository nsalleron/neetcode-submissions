class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    checkValidString(s: string): boolean {
        let minOpen = 0
        let maxOpen = 0
        let i = 0
        while(i < s.length){
            const char = s[i]

            if(char === '('){
                minOpen++
                maxOpen++
            } else if(char === ')'){
                minOpen--
                maxOpen--
            } else if(char === '*'){
                minOpen--
                maxOpen++
            }

            if(maxOpen < 0){
                return false
            }

            if(minOpen < 0){
                minOpen = 0
            }

            i++
        }
    
        // console.log({minOpen, maxOpen})

        return minOpen === 0

    }

}
