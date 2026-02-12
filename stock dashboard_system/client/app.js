let chart;

async function fetchStock() {
    const symbol = document.getElementById("symbol").value;
    const res = await fetch(`http://localhost:5000/api/stocks/${symbol}`);
    const data = await res.json();

    document.getElementById("prediction").innerText =
        "Predicted Price (SMA): " + data.predictedPrice;

    if (chart) chart.destroy();

    const ctx = document.getElementById("stockChart");

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: data.prices.map((_, i) => i + 1),
            datasets: [{
                label: data.symbol + " Price",
                data: data.prices
            }]
        }
    });
}
