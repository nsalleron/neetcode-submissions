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
            const dummy = new Node(0)
            let tail = dummy
            for(let current = head; current !== null; current = current.next){
                if(current.left !== null){
                    tail.next = current.left
                    tail = tail.next
                }
                if(current.right !== null){
                    tail.next = current.right
                    tail = tail.next
                }
            }
            head = dummy.next
        }

        return root
    }
}
