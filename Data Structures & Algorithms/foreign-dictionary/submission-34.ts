class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words: string[]): string {
        const adjList = {}

        for(let word of words){
            for(let c of word){
                if(!adjList[c]) adjList[c] = new Set()
            }
        }

        for(let i = 1; i < words.length; i++){
            const wordA = words[i - 1]
            const wordB = words[i]

            if(wordB.length < wordA.length && wordA.startsWith(wordB)){
                return ""
            }

            for(let j = 0; j < Math.min(wordA.length, wordB.length); j++){
                if(wordA[j] !== wordB[j]){
                    adjList[wordA[j]].add(wordB[j])
                    break
                }
            }
        }

        console.log({adjList})
        const output = []
        const visited = new Set()
        const cycle = new Set()

        const dfs = (c: string) => {
            if(visited.has(c)){
                return true
            }    
            if(cycle.has(c)){
                return false
            }

            cycle.add(c)
            for(let nei of adjList[c]){
                if(!dfs(nei)){
                    return false
                }
            }

            visited.add(c)
            cycle.delete(c)
            output.push(c)

            return true
        }

        for(let k in adjList){
            if(!dfs(k)){
                return ""
            }
        }
        return output.reverse().join('')

    }
}
