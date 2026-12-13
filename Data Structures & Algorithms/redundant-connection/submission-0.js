class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        // typical DSU problem
        const n = edges.length;
        let parent = Array.from({ length: n }, (_, i) => i);
        let size = Array.from({ length: n }, (_, i) => 1);
        function find(node) {
            const p = parent[node];
            if (p !== node) return find(p);
            return p;
        }
        function union(n1, n2) {
            const [p1, p2] = [find(n1), find(n2)];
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

        for (let [c, p] of edges) {
            if (!union(p, c)) return [c, p];
        }
    }
}
