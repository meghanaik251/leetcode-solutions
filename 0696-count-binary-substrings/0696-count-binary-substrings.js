
function countBinarySubstrings(s) {
    let previousGroup = 0;
    let currentGroup = 1;
    let count = 0;

    for (let i = 1; i < s.length; i++) {

        if (s[i] === s[i - 1]) {
            currentGroup++;
        } else {
            count += Math.min(previousGroup, currentGroup);

            previousGroup = currentGroup;
            currentGroup = 1;
        }
    }

    count += Math.min(previousGroup, currentGroup);

    return count;
}

console.log(countBinarySubstrings("00110011")); // 6
console.log(countBinarySubstrings("10101"));    // 4
console.log(countBinarySubstrings("000111"));   // 3
