// src/App.jsx
import React from 'react';
import Header from './components/Header';
import KeyPlayers from './components/KeyPlayers';
import BusinessModel from './components/BusinessModel';
import MarketForces from './components/MarketForces';
import DataVisualization from './components/DataVisualization';
import { aiMedicineData } from './data/ventureData';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header title={aiMedicineData.title} subtitle={aiMedicineData.subtitle} />
      <main className="container">
        <KeyPlayers players={aiMedicineData.keyPlayers} />
        <BusinessModel model={aiMedicineData.businessModel} />
        <DataVisualization data={aiMedicineData.marketData} />
        <MarketForces />
      </main>
    </div>
  );
}

export default App;