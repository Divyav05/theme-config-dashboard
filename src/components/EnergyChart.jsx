import React from 'react';
import { Line, PolarArea } from 'react-chartjs-2';
import { Chart as ChartJS, registerables } from 'chart.js';
ChartJS.register(...registerables);

export const EnergyChart = ({ type, primaryColor }) => {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Usage',
      data: [30, 40, 43, 50, 29, 38, 47],
      // This line ensures the chart turns RED (or any color) instantly
      backgroundColor: type === 'line' ? `${primaryColor}33` : [
        primaryColor, 
        `${primaryColor}CC`, 
        `${primaryColor}99`, 
        `${primaryColor}66`
      ],
      borderColor: primaryColor,
      borderWidth: 2,
      fill: true,
      tension: 0.4,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: type === 'polar' } }
  };

  return type === 'line' ? <Line data={data} options={options} /> : <PolarArea data={data} options={options} />;
};