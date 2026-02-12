const express = require("express");
const router = express.Router();
const { getStockData } = require("../services/predictionService");

router.get("/:symbol", (req, res) => {
    const symbol = req.params.symbol;
    const data = getStockData(symbol);
    res.json(data);
});

module.exports = router;
