import { useState, useEffect } from 'react';

const INITIAL_DATA = [
    { id: 1, ticker: 'AAPL', name: 'Apple Inc.', shares: 10, avgPrice: 175.5, currentPrice: 189.4 },
    { id: 2, ticker: 'TSLA', name: 'Tesla, Inc.', shares: 5, avgPrice: 240.2, currentPrice: 193.7 },
    { id: 3, ticker: 'NVDA', name: 'Nvidia Corp', shares: 8, avgPrice: 450.0, currentPrice: 721.3 },
];

export const usePortfolio = () => {
    const [stocks, setStocks] = useState(() => {
        const saved = localStorage.getItem('portfolio_stocks');
        return saved ? JSON.parse(saved) : INITIAL_DATA;
    });

    const [isBalanceVisible, setIsBalanceVisible] = useState(() => {
        const saved = localStorage.getItem('portfolio_visibility');
        return saved !== null ? JSON.parse(saved) : true;
    });

    useEffect(() => {
        localStorage.setItem('portfolio_stocks', JSON.stringify(stocks));
    }, [stocks]);

    useEffect(() => {
        localStorage.setItem('portfolio_visibility', JSON.stringify(isBalanceVisible));
    }, [isBalanceVisible]);

    const addStock = (stock) => {
        setStocks([...stocks, { ...stock, id: Date.now(), currentPrice: stock.avgPrice }]); // Using avgPrice as initial currentPrice
    };

    const toggleVisibility = () => setIsBalanceVisible(!isBalanceVisible);

    const calculateMetrics = () => {
        let totalValue = 0;
        let totalCost = 0;

        stocks.forEach(s => {
            totalValue += Number(s.shares) * Number(s.currentPrice);
            totalCost += Number(s.shares) * Number(s.avgPrice);
        });

        const totalPL = totalValue - totalCost;
        const plPercentage = totalCost !== 0 ? (totalPL / totalCost) * 100 : 0;

        return {
            totalValue,
            totalPL,
            plPercentage,
            dayPL: totalValue * 0.012, // Mocked day change
            dayPLPercentage: 1.2,
            isBalanceVisible
        };
    };

    const resetData = () => {
        setStocks(INITIAL_DATA);
        setIsBalanceVisible(true);
        localStorage.removeItem('portfolio_stocks');
        localStorage.removeItem('portfolio_visibility');
    };

    return { stocks, addStock, calculateMetrics, toggleVisibility, isBalanceVisible, resetData };
};
