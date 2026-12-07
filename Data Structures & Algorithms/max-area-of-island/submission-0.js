class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const R = grid.length;
        const C = grid[0].length;

        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];

        function dfs(r, c) {
            // out of bounds
            if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] === 0) return 0;

            grid[r][c] = 0;

            let area = 0;
            for (let [dr, dc] of dirs) {
                area += dfs(r + dr, c + dc);
            }
            return 1 + area;
        }

        let max = 0;
        for (let r = 0; r <= R; r++) {
            for (let c = 0; c <= C; c++) {
                max = Math.max(dfs(r,c), max)
            }
        }

        return max;
    }
}
