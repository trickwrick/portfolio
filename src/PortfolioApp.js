import React, { useContext, useEffect } from 'react';
import './App.css';
import Home from './Components/Home/Home';
import Navbar from './Components/Navbar/Navbar';
import { ThemeContext } from './ContextProvider/ThemeContext';
import { usePortfolio } from './ContextProvider/PortfolioContext';
import PreloaderWrapper from './Components/Preloader/Preloader';
import ScrollProgress from './Components/ScrollProgress/ScrollProgress';
import RobotBg from './Components/RobotBg/RobotBg';

function PortfolioApp() {
	const { newTheme } = useContext(ThemeContext);
	const { portfolio } = usePortfolio();

	useEffect(() => {
		portfolio.projects.forEach((project) => {
			const img = new Image();
			img.src = project.img;
		});
	}, [portfolio.projects]);

	return (
		<PreloaderWrapper>
			<ScrollProgress />
			<RobotBg />
			<div
				className='components'
				style={{
					background: 'transparent',
					color: newTheme.para,
					'--bg-default': newTheme.background,
					'--bg-highlight': newTheme.highlightBackground,
					'--accent-cyan': newTheme.accent,
					'--accent-orange': newTheme.accent2,
				}}
			>
				<Navbar />
				<Home />
			</div>
		</PreloaderWrapper>
	);
}

export default PortfolioApp;
