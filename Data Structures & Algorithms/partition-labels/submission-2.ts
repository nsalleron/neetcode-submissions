class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(S: string): number[] {
        const sIntervals = {}

        for(let i = 0; i < S.length; i++){
            let c = S[i]
            if(!sIntervals[c]){
                sIntervals[c] = []
            }
            sIntervals[c] = [Math.min(sIntervals[c][0] ?? i, i), Math.max(sIntervals[c][1] ?? i, i)] 
        }

        const res = []

        for(let key in sIntervals){
            if(res.length === 0){
                res.push(sIntervals[key])
                continue
            }

            const [prevS, prevE] = res[res.length - 1]
            const [currS, currE] = sIntervals[key]

            if(prevE >= currS){ 
                res[res.length - 1] = [
                    Math.min(prevS, currS),
                    Math.max(prevE, currE)
                ]
            } else if (prevE < currS){
                res.push(sIntervals[key])
            }
        }


        return res.map((e) => e[1] - e[0] + 1)
    }
}
