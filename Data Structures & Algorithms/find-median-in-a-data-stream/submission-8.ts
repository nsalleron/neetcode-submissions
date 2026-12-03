class MedianFinder {
    left = new MaxPriorityQueue()
    right = new MinPriorityQueue()

    constructor() {}

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num: number): void {
        if(num > this.left.front()){
            this.right.enqueue(num)
        } else {
            this.left.enqueue(num)
        }

        if(this.right.size() > this.left.size() + 1){
            this.left.enqueue(this.right.dequeue())
        } else if (this.left.size() > this.right.size() + 1){
            this.right.enqueue(this.left.dequeue())
        }

        //console.log({left: this.left.toArray(), right: this.right.toArray()})
    }


    /**
     * @return {number}
     */
    findMedian(): number {
        const num = this.right.size() + this.left.size()

        if(num % 2 == 0){
            return (this.right.front() + this.left.front()) / 2
        } else {
            if(this.left.size() > this.right.size()){
                return this.left.front()
            } else {
                return this.right.front()
            }
        }
    }
}
