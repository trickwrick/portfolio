import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { ThemeContextProvider } from './ContextProvider/ThemeContext';
import { PortfolioContextProvider } from './ContextProvider/PortfolioContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
	<React.StrictMode>
		<ThemeContextProvider>
			<PortfolioContextProvider>
				<App />
			</PortfolioContextProvider>
		</ThemeContextProvider>
	</React.StrictMode>
);

reportWebVitals();
