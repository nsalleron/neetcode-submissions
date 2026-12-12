class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s: string): string {
        let resLen = 0
        let res = ""
        for(let i = 0; i < s.length; i++){
            let l = i
            let r = i

            while(l >= 0 && r < s.length){
                if(s[l] !== s[r]){
                    break
                }
                
                if(r - l + 1 > resLen){
                    resLen = Math.max(resLen, r - l + 1 )
                    res = s.slice(l, r + 1)
                }
                l--
                r++
            }

            l = i
            r = i + 1
            while(l >= 0 && r < s.length){
                if(s[l] !== s[r]){
                    break
                }

                 if(r - l + 1 > resLen){
                    resLen = Math.max(resLen, r - l + 1 )
                    res = s.slice(l, r + 1)
                }
                l--
                r++
            }
        }

        return res
    }
}
