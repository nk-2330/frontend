import React, { useState } from 'react';
import './App.css';
import StockList from './components/StockList';
import StockChart from './components/StockChart';

function App() {
  const [selectedStock, setSelectedStock] = useState("AAPL");

  return (
    <div className="App">
      <header className="app-header">
        <h1>Real-Time Stock Ticker</h1>
      </header>
      <div className="content-wrapper">
        <StockList selectedStock={selectedStock} onSelectStock={setSelectedStock} />
        <StockChart symbol={selectedStock} />
      </div>
    </div>
  );
}

export default App;
