// src/components/DataVisualization.jsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DataVisualization = ({ data }) => {
  return (
    <section className="section">
      <h2>Market Growth Projection</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis label={{ value: 'Market Size ($B)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#0066ff" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
        <p className="chart-note">Projected AI Medicine Market Size (2023-2030)</p>
      </div>
    </section>
  );
};

export default DataVisualization;