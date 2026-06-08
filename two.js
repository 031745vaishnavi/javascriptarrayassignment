let prices = [-200, -50, 100, 300, 600, -700];

for (let price of prices) {
    if (price > 500) {
        console.log("First price greater than 500:", price);
        break;
    }
}