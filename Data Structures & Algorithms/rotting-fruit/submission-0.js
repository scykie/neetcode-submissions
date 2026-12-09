class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const R = grid.length;
        const C = grid[0].length;
        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];

        const q = [];
        let count = 0;
        let fresh = 0;

        function bfs() {
            while (q.length && fresh > 0) {
                const len = q.length;
                for (let i = 0; i < len; i++) {
                    const [r, c] = q.shift();

                    for (let [dr, dc] of dirs) {
                        const nr = r + dr;
                        const nc = c + dc;
                        if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) {
                            grid[nr][nc] = 2;
                            fresh--;
                            q.push([nr, nc]);
                        }
                    }
                }
                count++;
            }
        }

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (grid[r][c] === 1) fresh++;
                if (grid[r][c] === 2) q.push([r, c]);
            }
        }

        bfs();

        return fresh === 0 ? count : -1;
    }
}
