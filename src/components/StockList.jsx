import React from 'react';

const StockList = ({ stocks }) => {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '600' }}>My Stocks</h2>
                <span style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}>View All</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {stocks.map((stock) => (
                    <StockItem key={stock.id} stock={stock} />
                ))}
            </div>
        </div>
    );
};

const StockItem = ({ stock }) => {
    const change = stock.currentPrice - stock.avgPrice;
    const changePercent = (change / stock.avgPrice) * 100;
    const isPositive = change >= 0;

    return (
        <div className="glass" style={{
            padding: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transition: 'transform 0.2s ease',
            cursor: 'pointer'
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '12px',
                    color: 'var(--accent-blue)'
                }}>
                    {stock.ticker.substring(0, 1)}
                </div>
                <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600' }}>{stock.ticker}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{stock.shares} shares</p>
                </div>
            </div>

            <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: '600', fontSize: '16px' }}>
                    ${(stock.currentPrice * stock.shares).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
                <p style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: isPositive ? 'var(--success)' : 'var(--danger)'
                }}>
                    {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
                </p>
            </div>
        </div>
    );
};

export default StockList;
