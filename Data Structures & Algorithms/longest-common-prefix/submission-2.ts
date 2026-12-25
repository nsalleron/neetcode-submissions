class Trie {
    current: Map<string, Trie> = new Map()
    word = false
}

class Solution {
    root: Trie
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        if (strs.length === 1) {
            return strs[0];
        }
        this.root = new Trie()

        const add = (word: string) => {
            let trie = this.root
            for(let c of word){
                if(!trie.current.has(c)){
                    trie.current.set(c, new Trie())
                }
                trie = trie.current.get(c)
            }
            trie.word = true
        }

        add(strs[0])

        let nbChar = Number.MAX_SAFE_INTEGER
        for(let i = 1; i < strs.length; i ++){
            let trie = this.root
            let charInCommmon = 0
            for(let c of strs[i]){
                if(trie.current.has(c)){
                    charInCommmon++
                   
                } else {
                    break
                }
                trie = trie.current.get(c)
            }
            nbChar = Math.min(charInCommmon, nbChar)
        }

        return strs[0].slice(0, nbChar)
    }
}
