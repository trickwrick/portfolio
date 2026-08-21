import React from 'react';
import { motion } from 'framer-motion';
import styles from './FloatingBg.module.css';

const particles = Array.from({ length: 20 }, (_, i) => ({
	id: i,
	size: Math.random() * 6 + 2,
	x: Math.random() * 100,
	y: Math.random() * 100,
	duration: Math.random() * 10 + 15,
	delay: Math.random() * 5,
}));

const FloatingBg = () => (
	<div className={styles.container}>
		{particles.map((p) => (
			<motion.div
				key={p.id}
				className={styles.particle}
				style={{
					width: p.size,
					height: p.size,
					left: `${p.x}%`,
					top: `${p.y}%`,
				}}
				animate={{
					y: [0, -30, 0],
					opacity: [0.2, 0.6, 0.2],
				}}
				transition={{
					duration: p.duration,
					repeat: Infinity,
					delay: p.delay,
					ease: 'easeInOut',
				}}
			/>
		))}
	</div>
);

export default FloatingBg;
