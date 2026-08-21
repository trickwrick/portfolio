import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PortfolioApp from './PortfolioApp';
import Admin from './pages/Admin/Admin';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/admin" element={<Admin />} />
				<Route path="/*" element={<PortfolioApp />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
