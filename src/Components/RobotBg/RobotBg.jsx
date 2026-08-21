import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Zap, Cog } from 'lucide-react';
import styles from './RobotBg.module.css';
import { ROBOT } from '../../constants/colors';

const circuits = [
	{ d: 'M0,120 L200,120 L200,80 L400,80', from: 'left', delay: 0 },
	{ d: 'M800,0 L800,150 L600,150 L600,250', from: 'right', delay: 0.5 },
	{ d: 'M100,400 L100,300 L350,300 L350,200', from: 'bottom', delay: 1 },
	{ d: 'M700,500 L500,500 L500,350 L300,350', from: 'bottom', delay: 1.5 },
];

const cornerBots = [
	{ Icon: Bot, pos: styles.topLeft, delay: 0.2, color: ROBOT.cyan },
	{ Icon: Cpu, pos: styles.topRight, delay: 0.6, color: ROBOT.orange },
	{ Icon: Zap, pos: styles.bottomLeft, delay: 1.0, color: ROBOT.green },
	{ Icon: Cog, pos: styles.bottomRight, delay: 1.4, color: ROBOT.purple },
];

const RobotBg = () => (
	<div className={styles.container}>
		<div className={styles.grid} />

		<svg className={styles.circuitSvg} viewBox="0 0 800 600" preserveAspectRatio="none">
			{circuits.map((c, i) => (
				<motion.path
					key={i}
					d={c.d}
					fill="none"
					stroke={i % 2 === 0 ? ROBOT.cyan : ROBOT.orange}
					strokeWidth="1.5"
					strokeOpacity="0.3"
					initial={{ pathLength: 0, opacity: 0 }}
					animate={{ pathLength: 1, opacity: 0.4 }}
					transition={{ duration: 2, delay: c.delay, ease: 'easeInOut' }}
				/>
			))}
			{[120, 80, 150, 300, 500, 350].map((pos, i) => (
				<motion.circle
					key={`node-${i}`}
					cx={i % 2 === 0 ? 200 : 600}
					cy={pos}
					r="4"
					fill={ROBOT.cyan}
					initial={{ scale: 0 }}
					animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.6] }}
					transition={{ delay: 1 + i * 0.3, duration: 0.5 }}
				/>
			))}
		</svg>

		<motion.div
			className={styles.scanLine}
			animate={{ top: ['-5%', '105%'] }}
			transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
		/>

		{cornerBots.map(({ Icon, pos, delay, color }, i) => (
			<motion.div
				key={i}
				className={`${styles.cornerBot} ${pos}`}
				initial={{ opacity: 0, scale: 0 }}
				animate={{ opacity: 0.15, scale: 1, rotate: [0, 360] }}
				transition={{
					opacity: { delay, duration: 0.5 },
					scale: { delay, duration: 0.6, type: 'spring' },
					rotate: { delay: delay + 0.5, duration: 20, repeat: Infinity, ease: 'linear' },
				}}
			>
				<Icon size={48} color={color} strokeWidth={1} />
			</motion.div>
		))}

		{Array.from({ length: 8 }).map((_, i) => (
			<motion.div
				key={`hex-${i}`}
				className={styles.hex}
				style={{
					left: `${10 + (i * 12) % 80}%`,
					top: `${15 + (i * 17) % 70}%`,
				}}
				initial={{ opacity: 0, scale: 0, rotate: -30 }}
				animate={{
					opacity: [0, 0.3, 0.1],
					scale: [0, 1, 0.8],
					rotate: [0, 60, 120],
					y: [0, -20, 0],
				}}
				transition={{
					delay: i * 0.4,
					duration: 6 + i,
					repeat: Infinity,
					ease: 'easeInOut',
				}}
			/>
		))}
	</div>
);

export default RobotBg;
