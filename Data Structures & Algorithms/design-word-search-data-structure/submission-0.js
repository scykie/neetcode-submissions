class WordDictionary {
    constructor() {
        this.root = {};
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let node = this.root;
        for (let ch of word) {
            if (!node[ch]) node[ch] = {};
            node = node[ch];
        }
        node.isWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        function searchDfs(node, i) {
            if (i === word.length) return !!node.isWord;
            let ch = word[i];
            // dfs to all child nodes
            if (ch === ".") {
                for (let n of Object.keys(node)) {
                    if (n === "isWord") continue;
                    if (searchDfs(node[n], i + 1)) return true;
                }
                return false;
            }
            if (!node[ch]) return false;
            node = node[ch];
            return searchDfs(node, i + 1);
        }
        return searchDfs(this.root, 0);
    }
}
