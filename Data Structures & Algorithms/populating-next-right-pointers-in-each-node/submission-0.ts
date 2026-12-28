/**
 * Definition for a binary tree node.
 * class Node {
 *     constructor(val = 0, left = null, right = null, next = null) {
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
    connect(root: Node | null): Node {
    
        let head = root

        while(head !== null){
            let level = new Node(0)
            const tail = level
            for(let current = head; current !== null; current = current.next){
                if(current.left !== null){
                    level.next = current.left
                    level = level.next
                }
                if(current.right !== null){
                    level.next = current.right
                    level = level.next
                }
            }
            head = tail.next
        }

        return root

    }
}
