class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(h) {
        const R = h.length;
        const C = h[0].length;
        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];

        // Pacific: [0][1-C] || [1-R][0]
        const paci = Array.from({ length: R }, () => Array(C).fill(false));
        // Atlantic: [R][1-C] || [1-R][C]
        const atl = Array.from({ length: R }, () => Array(C).fill(false));

        function dfs(r, c, isAtlantic = true) {
            // check visited
            if (isAtlantic && atl[r][c]) return;
            if (!isAtlantic && paci[r][c]) return;

            if (isAtlantic) atl[r][c] = true;
            else paci[r][c] = true;

            for (let [dr, dc] of dirs) {
                const nr = r + dr;
                const nc = c + dc;

                // check boundary & valid
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && h[nr][nc] >= h[r][c]) {
                    dfs(nr, nc, isAtlantic);
                }
            }
        }

        // check each column
        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (r === 0 || c === 0) dfs(r, c, false);
                if (r === R - 1 || c === C - 1) dfs(r, c, true);
            }
        }

        let result = [];
        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (paci[r][c] && atl[r][c]) result.push([r, c]);
            }
        }

        return result;
    }
}
