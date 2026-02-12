import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import StockList from './components/StockList';
import AddStockForm from './components/AddStockForm';
import Settings from './components/Settings';
import PortfolioView from './components/PortfolioView';
import { usePortfolio } from './hooks/usePortfolio';

function App() {
  const { stocks, addStock, calculateMetrics, toggleVisibility, isBalanceVisible, resetData } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const metrics = calculateMetrics();

  const handleAddStock = (newStock) => {
    addStock(newStock);
    setIsAdding(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'portfolio':
        return (
          <PortfolioView
            stocks={stocks}
            metrics={metrics}
            onAddClick={() => setIsAdding(true)}
          />
        );
      case 'settings':
        return (
          <Settings
            onReset={resetData}
            isVisible={isBalanceVisible}
            onToggleVisibility={toggleVisibility}
          />
        );
      case 'home':
      default:
        return (
          <>
            <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Welcome back,</p>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>My Portfolio</h2>
              </div>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'linear-gradient(45deg, var(--accent-blue), var(--accent-purple))',
                border: '2px solid var(--glass-border)'
              }} />
            </header>

            <Dashboard metrics={metrics} onToggleVisibility={toggleVisibility} />
            <StockList stocks={stocks.slice(0, 3)} />
          </>
        );
    }
  };

  return (
    <Layout
      activeTab={activeTab}
      onNavigate={setActiveTab}
      onAddClick={() => setIsAdding(true)}
    >
      {renderContent()}

      {isAdding && (
        <AddStockForm
          onAdd={handleAddStock}
          onCancel={() => setIsAdding(false)}
        />
      )}
    </Layout>
  );
}

export default App;
