import React, { createContext, useEffect } from 'react';
import { theme } from '../constants/themes';

const getStoredMode = () => {
	try {
		const stored = localStorage.getItem('theme');
		if (!stored) return 'dark';
		const parsed = JSON.parse(stored);
		return parsed === 'light' || parsed === 'dark' ? parsed : 'dark';
	} catch {
		return 'dark';
	}
};

export const ThemeContext = createContext(null);

const ThemeContextProvider = ({ children }) => {
	const [mode, setMode] = React.useState(getStoredMode);

	const handleMode = () => {
		setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
	};

	useEffect(() => {
		localStorage.setItem('theme', JSON.stringify(mode));
	}, [mode]);

	const newTheme = theme[mode] || theme.dark;

	const value = { mode, newTheme, handleMode };
	return (
		<ThemeContext.Provider value={value}>
			{children}
		</ThemeContext.Provider>
	);
};

export { ThemeContextProvider };
