import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Register required Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingPieChart = () => {
  const data = {
    labels: ['Food', 'Rent', 'Travel', 'Bills', 'Other'],
    datasets: [
      {
        data: [450, 400, 250, 200, 150], // amounts
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF'
        ],
        borderWidth: 0.5,
      },
    ],
  };
  
   const options = {
    responsive: true, // chart adjusts to container size
    plugins: {
      legend: {
        position: 'top', // moves legend below chart
      },
    },
  };

  return <Pie data={data} options={options} />;
};

export default SpendingPieChart;
