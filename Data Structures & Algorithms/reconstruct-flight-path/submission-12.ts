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
            adj[k].sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
        }

        const output = []

        const dfs = (src: string) => {
            const dests = (adj[src] ?? [])
            while (dests && dests.length > 0) {
                dfs(dests.pop()!);
            }
            output.push(src)
        }

        dfs("JFK")

        return output.reverse()
    }
}
