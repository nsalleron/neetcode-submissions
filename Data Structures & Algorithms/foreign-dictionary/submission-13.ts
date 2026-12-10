class Solution {
    /**
     * @param {string[]} words
     * @returns {string}
     */
    foreignDictionary(words: string[]): string {
        const adj = {}
        for(let word of words){
            for(let c of word)
                adj[c] = new Set()
        }

        for(let i = 0; i < words.length - 1; i++){
            const wordA = words[i]
            const wordB = words[i + 1]

            if(wordA.length > wordB.length && wordA.startsWith(wordB)){
                return ""
            }

            for(let j = 0; j < Math.min(wordA.length, wordB.length); j++){
                if(wordA[j] !== wordB[j]){
                    adj[wordA[j]].add(wordB[j])
                    break
                }
            }
        }
        let visited = new Set()
        let cycle = new Set()
        const output = []

        const dfs = (char: string) => {
            if(cycle.has(char)){
                return false
            }
            if(visited.has(char)){
                return true
            }

            cycle.add(char)

            for(let nei of adj[char]){
                if(!dfs(nei)){
                    return false
                }
            }

            cycle.delete(char)
            visited.add(char)
            output.push(char)

            return true
        }

        for(let k in adj){
            if(!dfs(k)){
                return ""
            }
        }

        return output.reverse().join("")
    }
}
