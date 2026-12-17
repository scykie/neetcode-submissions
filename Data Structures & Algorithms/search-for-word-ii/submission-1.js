
class PrefixTree {
    constructor() {
        this.root = {};
    }

    insert(word) {
        let node = this.root;

        for (const ch of word) {
            if (!node[ch]) node[ch] = {};
            node = node[ch];
        }

        node.isWord = true;
    }
}

class Solution {
    findWords(board, words) {
        const R = board.length;
        const C = board[0].length;

        const dirs = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
        ];

        const trie = new PrefixTree();

        for (const word of words) {
            trie.insert(word);
        }

        const res = [];

        function dfs(r, c, node, path) {
            const ch = board[r][c];

            if (!node[ch]) return;

            node = node[ch];
            path += ch;

            // Found a complete word
            if (node.isWord) {
                res.push(path);

                // Prevent duplicate discoveries
                node.isWord = false;
            }

            // Mark current cell as visited
            board[r][c] = "#";

            for (const [dr, dc] of dirs) {
                const nr = r + dr;
                const nc = c + dc;

                if (
                    nr >= 0 &&
                    nr < R &&
                    nc >= 0 &&
                    nc < C &&
                    board[nr][nc] !== "#" &&
                    node[board[nr][nc]]
                ) {
                    dfs(nr, nc, node, path);
                }
            }

            // Backtrack
            board[r][c] = ch;
        }

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (trie.root[board[r][c]]) {
                    dfs(r, c, trie.root, "");
                }
            }
        }

        return res;
    }
}
