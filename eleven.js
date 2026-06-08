let prices = [199, 129, 98, 450, 600];

let count = 0;

for (let price of prices) {
    if (price < 100) {
        count++;
    }
}

console.log(count);