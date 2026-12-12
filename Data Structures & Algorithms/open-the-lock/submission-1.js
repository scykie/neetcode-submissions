class Solution {
    /**
     * @param {string[]} deadends
     * @param {string} target
     * @return {number}
     */
    openLock(deadends, target) {
        // '0000' -> 8 ways to turn, each digit +, -
        // min turns -> shortest path, BFS

        const visited = new Set(deadends);
        
        if (visited.has("0000")) return -1;

        const q = [["0000", 0]]; // combination, turns
        visited.add('0000')

        function getNextCombinations(comb) {
            const combs = [];

            for (let i = 0; i < 4; i++) {
                // Forward turn
                let fComb = [...comb];
                fComb[i] = (+comb[i] + 1) % 10;
                combs.push(fComb.join(""));

                // Reverse turn
                let rComb = [...comb];
                rComb[i] = (+comb[i] + 10 - 1) % 10;
                combs.push(rComb.join(""));
            }

            return combs;
        }

        while (q.length) {
            const len = q.length;
            for (let i = 0; i < len; i++) {
                const [comb, turns] = q.shift();

                if (comb === target) return turns;

                for (let next of getNextCombinations(comb)) {
                    if (!visited.has(next)) {
                        visited.add(next);
                        q.push([next, turns + 1]);
                    }
                }
            }
        }

        return -1;
    }
}
