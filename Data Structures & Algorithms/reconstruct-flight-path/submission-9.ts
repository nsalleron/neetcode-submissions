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
            adj[k].sort((a, b) => a.localeCompare(b))
        }

        const output = []

        const dfs = (src: string) => {
            while((adj[src] ?? []).length > 0){
                const dest = adj[src].shift()
                dfs(dest)
            }
            output.push(src)
        }

        dfs("JFK")

        return output.reverse()
    }
}
