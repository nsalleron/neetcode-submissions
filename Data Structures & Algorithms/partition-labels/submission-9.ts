class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(s: string): number[] {
        let map = {}
        for(let i = 0; i < s.length; i++){
            if(!map[s[i]]) map[s[i]] = [i, 0]
            map[s[i]] = [map[s[i]][0],i]
        }
        console.log({map})
        let keys = Object.keys(map)
        let res = [map[keys[0]]]
        for(let k = 1; k < keys.length; k++){
            let [currS, currE] = map[keys[k]]
            let [prevS, prevE] = res[res.length - 1]
            if(currS < prevE){ 
                res[res.length - 1] = [
                    Math.min(currS, prevS),
                    Math.max(currE, prevE)
                ]
            } else {
                res.push([currS, currE])
            }
            
        }

        return res.map(([a, b]) => b - a + 1)
    }

}
