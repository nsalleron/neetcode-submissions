class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets: string[][]): string[] {
        const adj = {}
        for(let [src, dest] of tickets){
            if(!adj[src]) adj[src] = []
            adj[src].push(dest)
        }


        for(let k in adj){
            adj[k].sort((a, b) => b.localeCompare(a))
        }

        const output = []
        
        const dfs = (src: string) => {
            while((adj[src] ?? []).length !== 0){
                const dest = (adj[src] ?? []).pop()
                dfs(dest)
            }

            adj[src] = []

            output.push(src)
        }

        dfs('JFK')

        return output.reverse()
    }
}
