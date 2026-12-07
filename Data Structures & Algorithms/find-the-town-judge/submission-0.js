class Solution {
    /**
     * @param {number} n
     * @param {number[][]} trust
     * @return {number}
     */
    findJudge(n, trust) {
        // n-1 incoming + 0 outgoing = judge

       let incoming = new Array(n + 1).fill(0);
        let outgoing = new Array(n + 1).fill(0);

        for (let [u, v] of trust) {
            outgoing[u]++;
            incoming[v]++;
        }

        //find
        for (let i = 1; i <= n; i++) {
            if (incoming[i] === n - 1 && outgoing[i] === 0) return i;
        }

        return -1;
    }
    // instead of 2 relations single 'score' array can be used 
    // +1 for incoming and -1 for outgoing 
    // jusdge will have a score of n-1
}
