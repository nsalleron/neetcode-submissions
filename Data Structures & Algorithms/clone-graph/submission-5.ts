/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node {
        const map = new Map()
        const dfs = (node: Node | null) => {
            if(node === null){
                return null
            }
            if(map.has(node)){
                return map.get(node)
            }

            const newNode = new Node(node.val)
            map.set(node, newNode)
            
            const arr = []
            for(let nei of node.neighbors){
                arr.push(dfs(nei))
            }

            newNode.neighbors = arr

            return newNode
        }

        return dfs(node)
    }
}
