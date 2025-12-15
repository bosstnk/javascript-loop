// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;
// Start coding here
minScore = scores[0]

for (let score of scores) {
    if (minScore > score) {
        minScore = score
    }
}
console.log(minScore);
