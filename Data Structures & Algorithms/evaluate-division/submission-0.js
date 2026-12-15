
class Solution {
    calcEquation(equations, values, queries) {
        const edj = {};

        // Build adjacency list
        for (let i = 0; i < equations.length; i++) {
            const [u, v] = equations[i];
            const w = values[i];

            if (!edj[u]) edj[u] = [];
            edj[u].push([v, w]);

            if (!edj[v]) edj[v] = [];
            edj[v].push([u, 1 / w]);
        }

        function dfs(src, tar) {
            if (!edj[src] || !edj[tar]) return -1;

            const visited = new Set();
            const stack = [[src, 1]];

            while (stack.length) {
                const [n, w] = stack.pop();

                visited.add(n);

                if (n === tar) return w;

                for (const [dn, dw] of edj[n]) {
                    if (!visited.has(dn)) {
                        stack.push([dn, w * dw]);
                    }
                }
            }

            return -1;
        }

        const res = [];

        for (const [u, v] of queries) {
            res.push(dfs(u, v));
        }

        return res;
    }
}
