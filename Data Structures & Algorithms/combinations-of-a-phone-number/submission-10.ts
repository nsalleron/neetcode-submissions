class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits: string): string[] {
        if(digits.length === 0){
            return [] 
        }
        const numberToLetter = {
            "2": ['a','b','c'],
            "3": ['d','e','f'],
            "4": ['g','h','i'],
            "5": ['j','k','l'],
            "6": ['m','n','o'],
            "7": ['p','q','r','s'],
            "8": ['t','u','v'],
            "9": ['w','x','y', 'z'],
        }

        const res = []
        const part = []

        const dfs = (index) => {
            if(index >= digits.length){
                res.push(part.join(""))
                return 
            }

            const char = digits[index]
            for(let c of numberToLetter[char]){
                part.push(c)
                dfs(index + 1)
                part.pop()
            }
        }

        dfs(0)

        return res
    }
}
