import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StockList({ selectedStock, onSelectStock }) {
  const [stocksData, setStocksData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const stocks = [
    'AAPL', 'GOOGL', 'MSFT', 'AMZN', 'META', 'TSLA', 'NVDA', 'JPM', 'V', 'WMT'
  ];

  useEffect(() => {
    const fetchStockPrices = async () => {
      try {
        const response = await axios.get('http://localhost:5001/api/stocks/prices');
        setStocksData(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch stock prices');
        setLoading(false);
      }
    };

    fetchStockPrices();
    const interval = setInterval(fetchStockPrices, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleStockSelect = (symbol) => {
    onSelectStock(symbol);
  };

  if (loading) {
    return (
      <div className="stock-list">
        <h2>Stock List</h2>
        <div className="loading">Loading stock data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stock-list">
        <h2>Stock List</h2>
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="stock-list">
      <h2>Stock List</h2>
      <ul>
        {stocks.map((symbol) => {
          const stockData = stocksData[symbol] || {};
          const price = stockData.price || '---';
          const change = parseFloat(stockData.change || 0);
          const changePercent = parseFloat(stockData.changePercent || 0);

          return (
            <li key={symbol}>
              <button
                className={"stock-button " + (selectedStock === symbol ? "active" : "")}
                onClick={() => handleStockSelect(symbol)}
              >
                <span className="stock-symbol">{symbol}</span>
                <span className="stock-price">${price}</span>
                <span className={"stock-change " + (change >= 0 ? "positive" : "negative")}>
                  {change >= 0 ? '+' : ''}{change.toFixed(2)} ({changePercent.toFixed(2)}%)
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default StockList;