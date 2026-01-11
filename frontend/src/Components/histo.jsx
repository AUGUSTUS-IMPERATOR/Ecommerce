import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';

const styles = {
  width: "500px",
  height: "500px"
}

const Histo = ({ start, end }) => {
  const [histoData, setHistoData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/purchase/histogram?start=${start}&end=${end}`);
        setHistoData(response.data);
      } catch (error) {
        console.error('There has been an error: ' + error);
      }
    };

    fetchData();
  }, [start, end]);

  if (!histoData) return <div>Loading...</div>;
  const sortedLabels = Object.keys(histoData).sort();
  
  const sortedValues = sortedLabels.map(label => histoData[label]);

  const chartData = {
    labels: sortedLabels,
    datasets: [
      {
        data: sortedValues,
        label: 'Total sales',
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
    ],
  };
  const chartOptions = {
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Total Sales by Date',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#333'
      }
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Date',
          font: {
            size: 14,
            weight: 'bold'
          },
          color: '#333'
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Total Sales ($)',
          font: {
            size: 14,
            weight: 'bold'
          },
          color: '#333'
        }
      }
    }
  };
  return (
    <div>
      <Bar data={chartData} width={450} height={450} options={chartOptions}/>
    </div>
  );
};

export default Histo;
