class Twitter {
    followMap = new Map<number, Set<number>>();
    postMap = new Map<number, number[][]>();
    old = 0;
    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId: number, tweetId: number): void {
        const tweets = this.postMap.get(userId) ?? [];
        tweets.push([this.old--, tweetId]);
        this.postMap.set(userId, tweets);
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId: number): number[] {
        this.follow(userId, userId);
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);

        const userList = this.followMap.get(userId);

        for (let user of userList) {
            const userPosts = (this.postMap.get(user) ?? []);

            if (userPosts.length > 0) {
                const index = userPosts.length - 1;
                const [time, tweetId] = userPosts[index];

                minHeap.enqueue([time, tweetId, user, index - 1]);
            }
        }

        const res = [];
        while (res.length < 10 && !minHeap.isEmpty()) {
            let [, tweetId, user, newIndex] = minHeap.dequeue();

            res.push(tweetId);

            if (newIndex >= 0) {
                const userPosts = this.postMap.get(user);
                const [time, tweetId] = userPosts[newIndex];

                minHeap.enqueue([time, tweetId, user, newIndex - 1]);
            }
        }

        return res
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId: number, followeeId: number): void {
        const followList = this.followMap.get(followerId) ?? new Set();
        followList.add(followeeId);
        this.followMap.set(followerId, followList);
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId: number, followeeId: number): void {
        const followList = this.followMap.get(followerId) ?? new Set();
        followList.delete(followeeId);
        this.followMap.set(followerId, followList);
    }
}
