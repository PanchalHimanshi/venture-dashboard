// src/components/BusinessModel.jsx
import React from 'react';

const BusinessModel = ({ model }) => {
  return (
    <section className="section">
      <h2>Business Model & Economics</h2>
      <div className="business-grid">
        <div className="business-card">
          <h3>Revenue Streams</h3>
          <ul>
            {model.revenue.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="business-card">
          <h3>Key Costs</h3>
          <ul>
            {model.costs.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="business-card highlight">
          <h3>Margins</h3>
          <p>{model.margins}</p>
        </div>
      </div>
    </section>
  );
};

export default BusinessModel;