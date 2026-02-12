import React from 'react';
import StockList from './StockList';

const PortfolioView = ({ stocks, metrics, onAddClick }) => {
    return (
        <div className="fade-in">
            <header style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Full Portfolio</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                    {stocks.length} assets · ${metrics.totalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </p>
            </header>

            <StockList stocks={stocks} />

            <button
                onClick={onAddClick}
                style={{
                    width: '100%',
                    marginTop: '24px',
                    background: 'var(--accent-blue)',
                    color: 'white',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '16px',
                    fontWeight: '600',
                    fontSize: '16px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(56, 189, 248, 0.3)'
                }}
            >
                + Add New Asset
            </button>
        </div>
    );
};

export default PortfolioView;
