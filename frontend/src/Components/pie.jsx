import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart } from 'chart.js/auto';

const PieChart = () => {
  const [pieData, setPieData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8080/purchase/numberOfPurchasesByCategory");
        setPieData(response.data);
      } catch (error) {
        console.error('There has been an error: ' + error);
      }
    };
    fetchData();
  }, []);

  const categoryColors = {
    'Accessories': 'rgba(173, 216, 230, 0.5)',
    'Laptop': 'rgba(255, 239, 153, 0.5)',
    'Phone': 'rgba(255, 183, 107, 0.5)'
  };

  const colors = Object.keys(pieData).map(category => categoryColors[category] || 'rgba(200, 200, 200, 0.5)');

  const chartData = {
    labels: Object.keys(pieData),
    datasets: [{
      label: "",
      data: Object.values(pieData),
      backgroundColor: colors, 
      borderColor: 'rgba(0, 0, 0, 0.2)', 
      borderWidth: 1
    }]
  };


  const chartOptions = {
    plugins: {
      legend: {
        display: true,
        position: 'top' 
      },
      title: {
        display: true,
        text: 'Purchases by Category',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#333'
      }
    },
    responsive: true,
    maintainAspectRatio: false
  };

  return (
    <div>
      <Pie data={chartData} options={chartOptions} width={450} height={450} />
    </div>
  );
};

export default PieChart;
