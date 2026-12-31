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

        while(pq !== pp){
            pp = pp.parent === null ? q : pp.parent
            pq = pq.parent === null ? p : pq.parent
        }

        return pp
    }
}
