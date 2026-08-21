import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { defaultPortfolio } from '../constants/defaultPortfolio';

const PortfolioContext = createContext(null);

export const PortfolioContextProvider = ({ children }) => {
	const [portfolio, setPortfolio] = useState(defaultPortfolio);
	const [loading, setLoading] = useState(true);

	const refresh = useCallback(async () => {
		try {
			const res = await fetch('/api/portfolio');
			if (res.ok) {
				const data = await res.json();
				if (data.portfolio) setPortfolio(data.portfolio);
			}
		} catch (err) {
			console.warn('Using default portfolio data');
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		refresh();
	}, [refresh]);

	return (
		<PortfolioContext.Provider value={{ portfolio, loading, refresh }}>
			{children}
		</PortfolioContext.Provider>
	);
};

export const usePortfolio = () => {
	const ctx = useContext(PortfolioContext);
	if (!ctx) throw new Error('usePortfolio must be used within PortfolioContextProvider');
	return ctx;
};
