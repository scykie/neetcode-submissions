class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        // directed graph
        // can't take the courses if its cyclic
        // kahn's algo

        const indeg = Array(numCourses).fill(0);
        const graph = Array.from({ length: numCourses }, () => []);

        let v = [];

        for (let [v, u] of prerequisites) {
            indeg[v]++;
            graph[u].push(v)
        }

        const q = [];
        for (let i = 0; i < numCourses; i++) {
            if (indeg[i] === 0) q.push(i);
        }

        while (q.length) {
            const u = q.shift();
            v.push(u)
            for (let v of graph[u]) {
                indeg[v]--;
                if (indeg[v] === 0) q.push(v);
            }
        }

        return v.length === numCourses ? v : [];
    }
}
