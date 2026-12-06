class Solution {
    /**
     * @param {string[]} words
     * @param {string} order
     * @return {boolean}
     */
    isAlienSorted(words, order) {
        function compare(w1, w2) {
            // equal length
            for (let i = 0; i < Math.min(w1.length, w2.length); i++) {
                if (w1[i] !== w2[i]) return order.indexOf(w1[i]) - order.indexOf(w2[i]);
            }

            return w1.length - w2.length;
        }

        let sortedWords = [...words].sort(compare);
        return words.join() === sortedWords.join();
    }
}
