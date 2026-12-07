/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if(!node) return null
        const n = node.length
        const v = Array(n).fill(0)
        const map = {}

        function dfs(node){
            if(v[node.val]) return map[node.val]

            const newNode = new Node(node.val)
            v[node.val] = true
            map[node.val] = newNode

            for(let nei of node.neighbors){
                const neiNode = dfs(nei)
                if(neiNode) newNode.neighbors.push(neiNode)
            }

            return newNode
        }

        return dfs(node)
    }
}
