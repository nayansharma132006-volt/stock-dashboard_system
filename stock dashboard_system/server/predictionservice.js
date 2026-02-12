function generateDummyPrices() {
    let prices = [];
    let base = 100;

    for (let i = 0; i < 30; i++) {
        base += Math.random() * 4 - 2;
        prices.push(parseFloat(base.toFixed(2)));
    }
    return prices;
}

function calculateSMA(prices) {
    const sum = prices.reduce((a, b) => a + b, 0);
    return (sum / prices.length).toFixed(2);
}

function getStockData(symbol) {
    const prices = generateDummyPrices();
    const prediction = calculateSMA(prices);

    return {
        symbol,
        prices,
        predictedPrice: prediction
    };
}

module.exports = { getStockData };
