import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';
import { Bot } from 'lucide-react';

const bootLines = [
	'> LOADING PORTFOLIO...',
	'> FETCHING PROJECTS...',
	'> SETTING UP UI...',
	'> READY ✓',
];

const Preloader = ({ onComplete }) => {
	const [progress, setProgress] = useState(0);
	const [lineIndex, setLineIndex] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setProgress((prev) => {
				if (prev >= 100) {
					clearInterval(interval);
					setTimeout(onComplete, 500);
					return 100;
				}
				return prev + 3;
			});
		}, 35);
		return () => clearInterval(interval);
	}, [onComplete]);

	useEffect(() => {
		const lineInterval = setInterval(() => {
			setLineIndex((prev) => Math.min(prev + 1, bootLines.length - 1));
		}, 400);
		return () => clearInterval(lineInterval);
	}, []);

	return (
		<motion.div
			className={styles.preloader}
			exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
			transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
		>
			<div className={styles.grid} />
			<motion.div
				className={styles.scanLine}
				animate={{ top: ['0%', '100%'] }}
				transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
			/>

			<motion.div
				className={styles.botIcon}
				initial={{ scale: 0, rotate: -180 }}
				animate={{ scale: 1, rotate: 0 }}
				transition={{ type: 'spring', stiffness: 200, damping: 15 }}
			>
				<motion.div
					animate={{ y: [0, -8, 0] }}
					transition={{ duration: 2, repeat: Infinity }}
				>
					<Bot size={64} strokeWidth={1.5} />
				</motion.div>
			</motion.div>

			<motion.h2
				className={styles.title}
				initial={{ opacity: 0, x: -30 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ delay: 0.3 }}
			>
				TRICKWRICK
			</motion.h2>
			<p className={styles.subtitle}>DEVELOPER PORTFOLIO</p>

			<div className={styles.bootLog}>
				{bootLines.slice(0, lineIndex + 1).map((line, i) => (
					<motion.p
						key={i}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						className={styles.bootLine}
					>
						{line}
					</motion.p>
				))}
			</div>

			<div className={styles.progressWrap}>
				<div className={styles.progressBar}>
					<motion.div className={styles.progressFill} style={{ width: `${progress}%` }} />
				</div>
				<span className={styles.percent}>{progress}%</span>
			</div>
		</motion.div>
	);
};

const PreloaderWrapper = ({ children }) => {
	const [loading, setLoading] = useState(true);

	return (
		<>
			<AnimatePresence mode="wait">
				{loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
			</AnimatePresence>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: loading ? 0 : 1 }}
				transition={{ duration: 0.6 }}
			>
				{children}
			</motion.div>
		</>
	);
};

export default PreloaderWrapper;
