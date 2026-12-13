/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function (fruits) {
    let low = 0
    let high = 0
    let maxLen = 0
    let map = new Map()

    while (high < fruits.length) {
        map.set(fruits[high], (map.get(fruits[high]) || 0) + 1)

        if (map.size <= 2) {
            maxLen = Math.max(maxLen, high - low + 1)
        }
        while (map.size > 2) {
            map.set(fruits[low], map.get(fruits[low]) - 1)
            if (map.get(fruits[low]) == 0) map.delete(fruits[low])
            low++
        }
        high++
    }

return maxLen

};