class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
         let adjList = {}
         for(let [crs, pre] of prerequisites){
            if(!adjList[crs]) adjList[crs] = []
            adjList[crs].push(pre)
         }

         const visited = new Set()

         const dfs = (crs: number) => {
            if(visited.has(crs)){
                return false
            }

            visited.add(crs)

            for(let pre of (adjList[crs] ?? [])){
                if(!dfs(pre)){
                    return false
                }
            }
            adjList[crs] = []
            visited.delete(crs)

            return true
         }

         for(let i = 0; i < numCourses; i++){
            if(!dfs(i)){
                return false
            }
         }

         return true


    }
}
