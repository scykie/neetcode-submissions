class Solution {
    // Next approach is multisource BFS:
    // More than one treasure position, need to find dist to nearest treasure
    // fastest bfs reaching the grid col first is the nearest
    islandsAndTreasure(grid) {
        const INF = 2147483647;
        const R = grid.length;
        const C = grid[0].length;
        const DIRS = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];

        const q = [];

        function bfs() {
            let level = 0;
            while (q.length) {
                const len = q.length;
                for (let i = 0; i < len; i++) {
                    const [r, c] = q.shift();

                    for (const [dr, dc] of DIRS) {
                        const nr = r + dr;
                        const nc = c + dc;

                        if (nr < 0 || nr >= R || nc < 0 || nc >= C || grid[nr][nc] !== INF) {
                            continue;
                        }

                        grid[nr][nc] = grid[r][c] + 1;
                        q.push([nr, nc]);
                    }
                }
                level++;
            }
        }

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (grid[r][c] === 0) {
                    q.push([r, c]);
                }
            }
        }

        bfs();

        return grid;
    }

    // This Works but is insufficient
    islandsAndTreasureDFS(grid) {
        const INF = 2147483647;
        const R = grid.length;
        const C = grid[0].length;

        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];

        function dfs(r, c, w = 0) {
            if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] === -1) return;

            // Already have a shorter path
            if (w > grid[r][c]) return;

            // Update shortest distance
            grid[r][c] = w;

            for (let [dr, dc] of dirs) {
                dfs(r + dr, c + dc, w + 1);
            }
        }

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (grid[r][c] === 0) {
                    dfs(r, c);
                }
            }
        }

        return grid;
    }
}
