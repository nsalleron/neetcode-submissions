class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words: string[]): string {
        const adj = {}
        for(let i = 0; i < words.length; i++){
            for(let c of words[i]){
                adj[c] = new Set()
            }
        }

        for(let i = 0; i < words.length; i++){
            for(let j = i + 1; j < words.length; j++){
                const wordA = words[i]
                const wordB = words[j]

                if(wordA.length > wordB.length && wordA.startsWith(wordB)){
                    return ""
                }

                const len = Math.min(wordA.length, wordB.length)
                for(let c = 0; c < len; c++){
                    if(wordA[c] !== wordB[c]){
                        adj[wordA[c]].add(wordB[c])
                        break
                    }
                }
            }
        }

        const visited = new Set()
        const cycle = new Set()

        const output = []

        const dfs = (c: string) => {
            if(cycle.has(c)){
                return false
            }
            if(visited.has(c)){
                return true
            }

            cycle.add(c)

            for(let newC of (adj[c] ?? [])){
                if(!dfs(newC)){
                    return false
                }
            }
            adj[c] = []
            visited.add(c)
            cycle.delete(c)
            output.push(c)

            return true
        }

        for(let c of Object.keys(adj)){
            if(!dfs(c)){
                return ""
            }
        }

        return output.reverse().join("")

    }
}
