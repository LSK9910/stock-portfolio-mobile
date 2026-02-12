import React from 'react';

const Settings = ({ onReset, isVisible, onToggleVisibility }) => {
    return (
        <div className="glass fade-in" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Settings</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h4 style={{ fontSize: '16px', fontWeight: '600' }}>Balance Visibility</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>Hide your total balance</p>
                    </div>
                    <button
                        onClick={onToggleVisibility}
                        style={{
                            background: isVisible ? 'var(--accent-blue)' : 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        {isVisible ? 'Visible' : 'Hidden'}
                    </button>
                </div>

                <div style={{ height: '1px', background: 'var(--glass-border)' }} />

                <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--danger)', marginBottom: '8px' }}>Danger Zone</h4>
                    <button
                        onClick={() => {
                            if (window.confirm('Are you sure you want to reset all portfolio data? This cannot be undone.')) {
                                onReset();
                            }
                        }}
                        style={{
                            width: '100%',
                            background: 'rgba(248, 113, 113, 0.1)',
                            color: 'var(--danger)',
                            border: '1px solid var(--danger)',
                            padding: '12px',
                            borderRadius: '12px',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}
                    >
                        Reset All Data
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
