class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        // sort
        nums.sort((a, b) => a - b);
        const res = [];

        function dfs(i, set = []) {
            if (i >= nums.length) {
                res.push([...set]);
                return;
            }

            // include
            set.push(nums[i]);
            dfs(i + 1, set);

            // exclude
            set.pop();

            // skip duplicates
            while (i < nums.length && nums[i] === nums[i + 1]) i++;

            dfs(i + 1, set);
        }

        dfs(0);
        return res;
    }
}
