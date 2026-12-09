class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses: number, prerequisites: number[][]): number[] {
        let adjList = {};
        for (let [crs, pre] of prerequisites) {
            if (!adjList[crs]) adjList[crs] = [];
            adjList[crs].push(pre);
        }

        const visited = new Set();
        const cycle = new Set();
        const output = [];

        const dfs = (crs: number) => {
            if (visited.has(crs)) {
                return true;
            }
            if(cycle.has(crs)){
                return false
            }

            cycle.add(crs);

            for (let pre of adjList[crs] ?? []) {
                if (!dfs(pre)) {
                    return false;
                }
            }

            visited.add(crs)
            cycle.delete(crs);
            output.push(crs)
            return true;
        };

        for (let i = 0; i < numCourses; i++) {
            if (!dfs(i)) {
                return [];
            }
        }

        return output;
    }
}
