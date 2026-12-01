class Solution {
    findItinerary(tickets: string[][]): string[] {
        // 1. Build adjacency list using standard arrays
        const adj: Record<string, string[]> = {};

        for (const [src, dst] of tickets) {
            if (!adj[src]) {
                adj[src] = [];
            }
            adj[src].push(dst);
        }

        // 2. Sort destinations in descending order
        // This puts the lexicographically smallest element at the end for O(1) pop()
        for (const src in adj) {
            adj[src].sort((a, b) => b.localeCompare(a));
        }

        const res: string[] = [];

        // 3. Hierholzer's DFS
        const dfs = (src: string) => {
            const destinations = adj[src];
            while (destinations && destinations.length > 0) {
                const next = destinations.pop()!;
                dfs(next);
            }
            res.push(src);
        };

        dfs("JFK");

        // Reverse the result to get the correct itinerary order
        return res.reverse();
    }
}