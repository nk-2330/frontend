import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js';
import 'chartjs-adapter-date-fns';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

function StockChart({ symbol }) {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5001/api/stock/${symbol}`);
        const data = response.data;

        setChartData({
          labels: data.map(point => new Date(point.timestamp)),
          datasets: [
            {
              label: `${symbol} Stock Price`,
              data: data.map(point => point.price),
              borderColor: '#1a237e',
              backgroundColor: 'rgba(26, 35, 126, 0.1)',
              borderWidth: 2,
              fill: true,
              tension: 0.4,
              pointRadius: 3,
              pointBackgroundColor: '#1a237e',
              pointBorderColor: '#fff',
              pointHoverRadius: 5,
              pointHoverBackgroundColor: '#1a237e',
              pointHoverBorderColor: '#fff'
            }
          ]
        });
        setLoading(false);
      } catch (err) {
        console.error('Error fetching stock data:', err);
        setError('Failed to fetch stock data');
        setLoading(false);
      }
    };

    fetchStockData();
    const interval = setInterval(fetchStockData, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [symbol]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14
          }
        }
      },
      title: {
        display: true,
        text: `${symbol} Stock Price Chart`,
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: 20
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#1a237e',
        bodyColor: '#1a237e',
        borderColor: '#e0e0e0',
        borderWidth: 1,
        padding: 10,
        bodyFont: {
          size: 14
        },
        titleFont: {
          size: 14,
          weight: 'bold'
        }
      }
    },
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'minute',
          displayFormats: {
            minute: 'HH:mm'
          }
        },
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 12
          }
        }
      },
      y: {
        beginAtZero: false,
        grid: {
          color: '#f0f0f0'
        },
        ticks: {
          font: {
            size: 12
          },
          callback: (value) => `$${value.toFixed(2)}`
        }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    }
  };

  if (loading) {
    return (
      <div className="stock-chart">
        <div className="loading">Loading chart data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stock-chart">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="stock-chart">
      <div style={{ height: '500px' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}

export default StockChart;