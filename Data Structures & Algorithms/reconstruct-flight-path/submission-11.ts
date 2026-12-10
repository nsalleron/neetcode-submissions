class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets: string[][]): string[] {
        const adj: Record<string, string[]> = {}
        for(let [src, dest] of tickets){
            if(!adj[src]) adj[src] = []
            adj[src].push(dest)
        }

        for(let k in adj){
            adj[k].sort((a, b) => b.localeCompare(a))
        }


        const output = []

        const dfs = (src: string) => {
            const list = (adj[src] ?? [])

            while(list.length > 0){
                const dest = list.pop()
                dfs(dest)
            }

            output.push(src)
        }

        dfs("JFK")

        return output.reverse()
    }
}
