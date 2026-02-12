import React from 'react';

const Dashboard = ({ metrics, onToggleVisibility }) => {
    const { totalValue, totalPL, plPercentage, dayPL, dayPLPercentage, isBalanceVisible } = metrics;

    const formatValue = (val, isCurrency = true) => {
        if (!isBalanceVisible) return '••••••';
        return isCurrency
            ? `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : `${val >= 0 ? '+' : ''}${Math.abs(val).toLocaleString()} (${plPercentage.toFixed(2)}%)`;
    };

    return (
        <div className="glass" style={{
            padding: '24px',
            marginBottom: '24px',
            background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(129, 140, 248, 0.1) 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative Blur */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '150px',
                height: '150px',
                background: 'var(--accent-blue)',
                filter: 'blur(60px)',
                opacity: 0.2,
                borderRadius: '50%'
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Total Balance</p>
                <button
                    onClick={onToggleVisibility}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--accent-blue)',
                        cursor: 'pointer',
                        padding: '4px',
                        fontSize: '12px',
                        fontWeight: '600'
                    }}
                >
                    {isBalanceVisible ? 'HIDE' : 'SHOW'}
                </button>
            </div>

            <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '24px' }}>
                {formatValue(totalValue)}
            </h1>

            <div style={{ display: 'flex', gap: '32px' }}>
                <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '4px' }}>Total Profit</p>
                    <p style={{ color: totalPL >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
                        {formatValue(totalPL, false)}
                    </p>
                </div>
                <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '4px' }}>Day Change</p>
                    <p style={{ color: dayPL >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
                        {isBalanceVisible ? `${dayPL >= 0 ? '+' : ''}$${Math.abs(dayPL).toLocaleString()} (${dayPLPercentage.toFixed(2)}%)` : '••••••'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
