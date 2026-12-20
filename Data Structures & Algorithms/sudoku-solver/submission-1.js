class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solveSudoku(board) {
        const rowsSet = Array.from({length:9}, () => new Set())
        const colsSet = Array.from({length:9}, () => new Set())
        const gridSet = Array.from({length:9}, () => new Set())

        function findGrid(r,c){
            return Math.floor(r/3)*3 + Math.floor(c/3)
        }

        function addSeen(r,c, val){
            const grid = findGrid(r,c)
            rowsSet[r].add(val)
            colsSet[c].add(val)
            gridSet[grid].add(val)
            board[r][c] = val

        }

        function removeSeen(r,c, val){
            const grid = findGrid(r,c)
            rowsSet[r].delete(val)
            colsSet[c].delete(val)
            gridSet[grid].delete(val)
            board[r][c] = "."
        }

        for(let r = 0; r < 9; r++){
            for(let c = 0; c < 9; c++){
                if(board[r][c] !== "."){
                    addSeen(r,c, board[r][c])
                }
            }
        }

        function findChoices(r,c){
            const res = []
            const grid = findGrid(r,c)

            for(let i = 1; i <= 9; i++){
                const iString = i.toString()
                if(!rowsSet[r].has(iString) && !colsSet[c].has(iString) && !gridSet[grid].has(iString)){
                    res.push(iString)
                }
            }

            return res
        }

        backtrack(0,0)

        function backtrack(r,c){
            if(r >= 9){
                return true
            }

            if(c >= 9){
                return backtrack(r+1, 0)
            }
            const current = board[r][c]

            if(current !== "."){
                return backtrack(r, c+1)
            }

            const choices = findChoices(r,c)

            if(choices.length === 0){
                return false
            }

            for(let i = 0; i < choices.length; i++){
                addSeen(r,c, choices[i])
                if(backtrack(r, c+1)){
                    return true
                }
                removeSeen(r,c, choices[i])
            }
            return false
        }

    }
}
