class Solution {
    /**
     * @param {number[][]} isConnected
     * @return {number}
     */
    findCircleNum(isConnected: number[][]): number {
        const par = Array.from({ length: isConnected.length }, (_, i) => i);
        const rank = Array.from({ length: isConnected.length }, () => 1);

        const find = (n: number) => {
            let p = par[n];
            while (p !== par[p]) {
                par[p] = par[par[p]];
                p = par[p];
            }
            return p;
        };

        const union = (n1: number, n2: number) => {
            const p1 = find(n1);
            const p2 = find(n2);

            if (p1 === p2) {
                return false;
            }

            if (rank[p1] > rank[p2]) {
                par[p2] = p1;
                rank[p1]++;
            } else if (rank[p2] > rank[p1]) {
                par[p1] = p2;
                rank[p2]++;
            } else {
                par[p2] = p1
                rank[p1]++
            }

            return true;
        };

        let province = 0

        for(let i = 0; i < isConnected.length; i++){
            for(let j = 0; j < isConnected.length;j++){
                if(isConnected[i][j]){
                    if(union(i, j)){
                        province += 1
                    }
                }
            }
        }

        return isConnected.length - province
    }
}
