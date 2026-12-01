class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets: string[][]): string[] {
        const adjList = {};
        for (let [src, dest] of tickets) {
            if (!adjList[src]) {
                adjList[src] = new PriorityQueue((a, b) => a.localeCompare(b));
            }

            adjList[src].enqueue(dest);
        }

        const res = [];

        const dfs = (src) => {
            if(src === null){
                return
            }

            while(adjList[src] && !adjList[src].isEmpty()){
                const next = adjList[src].dequeue();
                dfs(next);

            }

            res.push(src);
        };

        dfs("JFK");

        return res.reverse();
    }
}
