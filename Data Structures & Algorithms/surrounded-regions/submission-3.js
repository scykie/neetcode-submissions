class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */

    // enclosed if not touching boundary
    solve(board) {
        const [R, C] = [board.length, board[0].length];
        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];
        

        function dfsRecursive(r, c) {
            if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] === "X") return;
            board[r][c] = "S";
            for (let [dr, dc] of dirs) {
                dfs(r + dr, c + dc);
            }
        }

        function dfs(r, c) {
            const stack = [[r, c]];

            while (stack.length) {
                const [r, c] = stack.pop();

                if (
                    r < 0 || r >= R ||
                    c < 0 || c >= C ||
                    board[r][c] !== "O"
                ) continue;

                board[r][c] = "S";

                for (const [dr, dc] of dirs) {
                    stack.push([r + dr, c + dc]);
                }
            }
        }


        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (board[r][c] === "O" && (r === 0 || c == 0 || r === R - 1 || c === C - 1))
                    dfs(r, c);
            }
        }

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                board[r][c] = board[r][c] === "S" ? "O" : "X";
            }
        }

        return board;
    }
}
