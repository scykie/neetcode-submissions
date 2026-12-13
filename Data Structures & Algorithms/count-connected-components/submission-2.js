class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n, edges) {
        // typical DSU problem
        let parent = Array.from({ length: n }, (_, i) => i);
        let size = Array.from({ length: n }, (_, i) => 1);
        function getParent(node) {
            const p = parent[node];
            if (p !== node) return getParent(p);
            return p;
        }
        function addNode(n1, n2) {
            const [p1, p2] = [getParent(n1), getParent(n2)];
            // same parent -> cycle
            if (p1 === p2) return false;
            if (size[p1] >= size[p2]) {
                parent[p2] = p1;
                size[p1] = size[p1] + size[p2];
            } else {
                parent[p1] = p2;
                size[p2] = size[p1] + size[p2];
            }
            return true;
        }

        let count = n
        for (let [c, p] of edges) {
            if (addNode(p, c)) count--
        }

        return count
    }
}
