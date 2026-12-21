/**
 * Definition for a binary tree node.
 * class Node {
 *     val: number;
 *     left: Node | null;
 *     right: Node | null;
 *     next: Node | null;
 *     constructor(val = 0, left: Node | null = null, right: Node | null = null, next: Node | null = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} root
     * @return {Node}
     */
    connect(root: Node | null): Node | null {
        if(root === null) return null
        let front = 0
        let q = [root]

        while(q.length > front){
            let len = q.length - front
            let prev = null
            for(let i = 0; i < len; i++){
                const node = q[front++]
                if(prev == null){
                    prev = node
                } else {
                    prev.next = node
                    prev = node
                }

                if(node.left !== null){
                    q.push(node.left)
                }

                if(node.right !== null){
                    q.push(node.right)
                }
            }
        }

        return root 
    }
}
