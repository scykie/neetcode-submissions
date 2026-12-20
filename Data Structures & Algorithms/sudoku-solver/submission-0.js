class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solveSudoku(board) {
        const [R, C] = [board.length, board[0].length];
        const rows = Array.from({ length: R }, () => new Set());
        const cols = Array.from({ length: C }, () => new Set());
        const boxes = Array.from({ length: (R / 3) * (C / 3) }, () => new Set());
        const empty = [];

        function getSubMatrix(r, c) {
            return Math.floor(r / 3) * 3 + Math.floor(c / 3);
        }

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                const ch = board[r][c];
                if (ch === ".") {
                    // optimisation
                    empty.push([r, c]);
                } else {
                    rows[r].add(ch);
                    cols[c].add(ch);
                    boxes[getSubMatrix(r, c)].add(ch);
                }
            }
        }

        const dfs = (i) => {
            if (i === empty.length) return true;

            const [r, c] = empty[i];
            const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            for (let d = 1; d <= 9; d++) {
                const ch = String(d);
                if (rows[r].has(ch) || cols[c].has(ch) || boxes[b].has(ch)) {
                    continue;
                }
                board[r][c] = ch;
                rows[r].add(ch);
                cols[c].add(ch);
                boxes[b].add(ch);
                if (dfs(i + 1)) return true;
                // try a different digit if the others dont satisfy
                rows[r].delete(ch);
                cols[c].delete(ch);
                boxes[b].delete(ch);
            }
            board[r][c] = '.';
            return false;
        };

        dfs(0);
    }
}
