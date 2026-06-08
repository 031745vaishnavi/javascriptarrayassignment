let prices = [120, 340, 490, 550, 800, 900];

for (let price of prices) {
    if (price >= 500) {
        console.log("First price greater than 500:", price);
        break;
    }
}