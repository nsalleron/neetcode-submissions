class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(s: string): number[] {
        const map = new Map<string, number[]>()
        for(let i = 0; i < s.length; i++){
            const indices = (map.get(s[i]) ?? [])
            indices.push(i)
            map.set(s[i], indices)
        }

        for(let [k, v] of map){
            const values = v.length === 1 ? [v[0], v[0]] : [v[0], v[v.length - 1]]
            map.set(k, values)
        }

        const intervals = [...map.values()]

        const res = [intervals[0]]

        for(let i = 1; i < intervals.length; i++){
            const [prevStart, prevEnd] = res[res.length - 1]
            const [start, end] = intervals[i]

            if(prevEnd > start){ // fusion
                res[res.length - 1] = [
                    Math.min(prevStart, start),
                    Math.max(prevEnd, end)
                ]
            } else {
                res.push(intervals[i])
            }
        }

        return res.map((i) => i[1] - i[0] + 1)



    }
}
