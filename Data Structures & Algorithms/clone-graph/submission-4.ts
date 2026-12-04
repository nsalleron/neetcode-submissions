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
        const nodeToClone = {}

        const dfs = (node: Node | null) => {
            if(node === null){
                return null
            }

            if(nodeToClone[node.val] !== undefined){
                return nodeToClone[node.val]
            }

            nodeToClone[node.val] = new Node(node.val)

            let neighbors = []
            for(let nei of (node.neighbors ?? [])) {
                neighbors.push(dfs(nei))
            }

            nodeToClone[node.val].neighbors = neighbors

            return nodeToClone[node.val]

        }

        return dfs(node)
    }
}
