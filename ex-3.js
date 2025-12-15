// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;

minScore = scores[0]
for (const item of scores){
    if (item < minScore ){
        minScore = item;
    }
}

console.log(minScore);
