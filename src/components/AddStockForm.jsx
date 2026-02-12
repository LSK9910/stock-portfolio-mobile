import React, { useState } from 'react';

const AddStockForm = ({ onAdd, onCancel }) => {
    const [ticker, setTicker] = useState('');
    const [shares, setShares] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!ticker || !shares || !price) return;
        onAdd({ ticker: ticker.toUpperCase(), shares: Number(shares), avgPrice: Number(price) });
        setTicker('');
        setShares('');
        setPrice('');
    };

    return (
        <div className="glass fade-in" style={{
            padding: '24px',
            marginBottom: '24px',
            border: '1px solid var(--accent-blue)'
        }}>
            <h3 style={{ marginBottom: '16px' }}>Add New Stock</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                    type="text"
                    placeholder="Ticker (e.g. AAPL)"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value)}
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        padding: '12px',
                        color: 'white',
                        outline: 'none'
                    }}
                />
                <input
                    type="number"
                    placeholder="Number of Shares"
                    value={shares}
                    onChange={(e) => setShares(e.target.value)}
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        padding: '12px',
                        color: 'white',
                        outline: 'none'
                    }}
                />
                <input
                    type="number"
                    step="0.01"
                    placeholder="Avg Purchase Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        padding: '12px',
                        color: 'white',
                        outline: 'none'
                    }}
                />
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <button type="submit" style={{
                        flex: 1,
                        background: 'var(--accent-blue)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        padding: '12px',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}>Add Stock</button>
                    <button type="button" onClick={onCancel} style={{
                        flex: 1,
                        background: 'transparent',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        padding: '12px',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default AddStockForm;
