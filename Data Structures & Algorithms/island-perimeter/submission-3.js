class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    islandPerimeter(grid) {
        const [R, C] = [grid.length - 1, grid[0].length - 1];
        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];
        let v = new Set();
        function dfs(r, c) {
            // check out of bounds
            if (r > R || r < 0 || c > C || c < 0) return 1;
            if (grid[r][c] === 0) return 1;
            if (v.has(`${r},${c}`)) return 0;
            let peri = 0;
            v.add(`${r},${c}`);
            for (let [dr, dc] of dirs) {
                peri += dfs(r + dr, c + dc)
            }
            return peri;
        }

        for (let r = 0; r <= R; r++) {
            for (let c = 0; c <= C; c++) {
                if (grid[r][c] === 1) {
                    return dfs(r, c);
                }
            }
        }

        return 0

    }
}
