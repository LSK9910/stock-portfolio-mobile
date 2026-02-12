import React from 'react';
import '../styles/global.css';

const Layout = ({ children, onAddClick, activeTab, onNavigate }) => {
    return (
        <div className="container">
            <main className="fade-in">
                {children}
            </main>

            <nav className="glass" style={{
                position: 'fixed',
                bottom: '20px',
                left: '20px',
                right: '20px',
                height: '70px',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                zIndex: 1000
            }}>
                <NavItem
                    label="Home"
                    active={activeTab === 'home'}
                    onClick={() => onNavigate('home')}
                />
                <NavItem
                    label="Portfolio"
                    active={activeTab === 'portfolio'}
                    onClick={() => onNavigate('portfolio')}
                />
                <NavItem label="Add" onClick={onAddClick} />
                <NavItem
                    label="Settings"
                    active={activeTab === 'settings'}
                    onClick={() => onNavigate('settings')}
                />
            </nav>
        </div>
    );
};

const NavItem = ({ label, active, onClick }) => (
    <div
        onClick={onClick}
        style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            color: active ? 'var(--accent-blue)' : 'var(--text-secondary)',
            cursor: 'pointer'
        }}
    >
        <div style={{
            width: '24px',
            height: '24px',
            background: active ? 'var(--accent-blue)' : 'var(--text-secondary)',
            borderRadius: '6px',
            opacity: active ? 1 : 0.5
        }} />
        <span style={{ fontSize: '10px', fontWeight: '500' }}>{label}</span>
    </div>
);

export default Layout;
