class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @param {number[][]} queries
     * @return {boolean[]}
     */
    checkIfPrerequisite(numCourses, prerequisites, queries) {
        // can build a prerequisites adj list
const deps = Array.from(
            { length: numCourses },
            () => new Set()
        );

        const visited = Array(numCourses).fill(false);

        function dfs(node) {
            if (visited[node]) return deps[node];

            visited[node] = true;

            for (const dep of deps[node]) {
                const ancestors = dfs(dep);

                for (const ancestor of ancestors) {
                    deps[node].add(ancestor);
                }
            }

            return deps[node];
        }

        for (const [u, v] of prerequisites) {
            deps[v].add(u);
        }

        for (let i = 0; i < numCourses; i++) {
            dfs(i);
        }

        return queries.map(([u, v]) => deps[v].has(u));
    }
}
