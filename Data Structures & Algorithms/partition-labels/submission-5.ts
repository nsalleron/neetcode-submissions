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

        let res = []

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



                let lastIndex = {}
        for(let i = 0; i < S.length; i++){
            lastIndex[S[i]] = i
        }

        res = []
        let size = 0;
        let end = 0;

        for(let i = 0; i < S.length; i++){
            size++
            end = Math.max(end, lastIndex[S[i]])

            if(i === end){
                res.push(size)
                size = 0
            }
        }

        return res


        return res.map((e) => e[1] - e[0] + 1)
    }
}
