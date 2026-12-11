class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {
        const memo = Array.from({ length: s.length + 1 }, () => Array.from({ length: p.length + 1 }, () => undefined));

        const dfs = (idxS: number, idxP: number): boolean => {
            if (memo[idxS][idxP] !== undefined) {
                return memo[idxS][idxP];
            }
            if (idxS >= s.length && idxP >= p.length) {
                return true;
            }
            if (idxP >= p.length) {
                return false;
            }

            let match = idxS < s.length && (s[idxS] === p[idxP] || p[idxP] === ".");
            
            if (idxP + 1 < p.length && p[idxP + 1] === "*") {
                return (memo[idxS][idxP] = dfs(idxS, idxP + 2) || (match && dfs(idxS + 1, idxP)));
            } 
            if(match){
                return (memo[idxS][idxP] = dfs(idxS + 1, idxP + 1));
            }

            

            return (memo[idxS][idxP] = false);
        };

        return dfs(0, 0);
    }
}
