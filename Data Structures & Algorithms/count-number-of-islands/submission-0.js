class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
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
            if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] === "0") return false;

            grid[r][c] = "0"

            for(let [dr, dc] of dirs){
                dfs(r+dr, c+dc)
            }
            return true
        }

        let count = 0
        for(let r = 0; r<= R; r++){
            for (let c =0; c<=C; c++){
                if(dfs(r,c))count++
            }
        }

        return count
    }
}
