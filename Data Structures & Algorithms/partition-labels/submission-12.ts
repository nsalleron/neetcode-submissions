class Solution {
    /**
     * @param {string} s
     * @return {number[]}
     */
    partitionLabels(s: string): number[] {
        const map = {}

        for(let i = 0; i < s.length; i++){
            if(!map[s[i]]) map[s[i]] = [i,i]
            map[s[i]] = [map[s[i]][0], i]
        }

        const intervals = Object.values<number[]>(map).sort((a, b) => a[0] - b[0])
        let res = [intervals[0]]
        for(let i = 1; i < intervals.length; i++){
            const [prevStart, prevEnd] = res[res.length - 1]
            const [currStart, currEnd] = intervals[i]

            if(currStart <= prevEnd){
                res[res.length - 1] = [
                    Math.min(prevStart, currStart),
                    Math.max(prevEnd, currEnd)
                ]
            } else {
                res.push(intervals[i])
            }
        }

        return res.map((e) => e[1] - e[0] + 1)

    }
}
