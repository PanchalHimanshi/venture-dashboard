// src/components/MarketForces.jsx
import React from 'react';

const MarketForces = () => {
  const forces = [
    { title: "Drivers", items: ["Aging population", "Rising healthcare costs", "Genomic data explosion"] },
    { title: "Barriers", items: ["Regulatory hurdles", "Data privacy concerns", "Clinical validation time"] },
    { title: "Opportunities", items: ["Rare disease treatment", "Preventive medicine", "Global expansion"] }
  ];

  return (
    <section className="section">
      <h2>Market Forces & Long-term Potential</h2>
      <div className="forces-grid">
        {forces.map((force, idx) => (
          <div key={idx} className="force-card">
            <h3>{force.title}</h3>
            <ul>
              {force.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarketForces;