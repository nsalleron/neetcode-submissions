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
