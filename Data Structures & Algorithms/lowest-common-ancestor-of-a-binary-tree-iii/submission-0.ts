/**
 * // Definition for a Node.
 * function Node(val) {
 *    this.val = val;
 *    this.left = null;
 *    this.right = null;
 *    this.parent = null;
 * }
 */
class Solution {
    /**
     * @param {Node} p
     * @param {Node} q
     * @return {Node}
     */
    lowestCommonAncestor(p: Node | null, q: Node | null): Node {
        let pp = p
        let pq = q

        while((pp !== pq)){
            if(pp.parent !== null){
                pp = pp.parent
            }
            if(pq.parent !== null){
                pq = pq.parent
            }

            if(pp === q){
                return q
            }
            if(pq === p){
                return p
            }
        }

        return pq
    }
}
