import React from 'react';
import { motion } from 'framer-motion';
import styles from './RobotAvatar.module.css';
import { ROBOT } from '../../constants/colors';

const RobotAvatar = () => (
	<div className={styles.wrapper}>
		<motion.div
			className={styles.ring1}
			animate={{ rotate: 360 }}
			transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
		/>
		<motion.div
			className={styles.ring2}
			animate={{ rotate: -360 }}
			transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
		/>
		<motion.svg
			viewBox="0 0 200 240"
			className={styles.robot}
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
		>
			<motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
				{/* Antenna */}
				<motion.line
					x1="100" y1="30" x2="100" y2="10"
					stroke={ROBOT.cyan} strokeWidth="3"
					animate={{ opacity: [0.5, 1, 0.5] }}
					transition={{ duration: 1.5, repeat: Infinity }}
				/>
				<motion.circle
					cx="100" cy="8" r="5"
					fill={ROBOT.orange}
					animate={{ scale: [1, 1.4, 1] }}
					transition={{ duration: 1.5, repeat: Infinity }}
				/>
				{/* Head */}
				<rect x="55" y="30" width="90" height="70" rx="12" fill="#0f1624" stroke={ROBOT.cyan} strokeWidth="2" />
				{/* Eyes */}
				<motion.rect
					x="70" y="55" width="22" height="12" rx="3"
					fill={ROBOT.cyan}
					animate={{ opacity: [1, 0.3, 1] }}
					transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
				/>
				<motion.rect
					x="108" y="55" width="22" height="12" rx="3"
					fill={ROBOT.cyan}
					animate={{ opacity: [1, 0.3, 1] }}
					transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
				/>
				{/* Mouth */}
				<rect x="78" y="78" width="44" height="6" rx="3" fill={ROBOT.orange} opacity="0.7" />
				{/* Body */}
				<rect x="45" y="105" width="110" height="90" rx="10" fill="#0f1624" stroke={ROBOT.orange} strokeWidth="2" />
				{/* Chest panel */}
				<rect x="65" y="120" width="70" height="50" rx="6" fill="#0a0e17" stroke={ROBOT.cyan} strokeWidth="1" opacity="0.8" />
				<motion.circle
					cx="100" cy="145" r="15"
					fill="none" stroke={ROBOT.cyan} strokeWidth="2"
					animate={{ rotate: 360 }}
					transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
					style={{ transformOrigin: '100px 145px' }}
				/>
				<text x="100" y="150" textAnchor="middle" fill={ROBOT.cyan} fontSize="10" fontFamily="monospace" fontWeight="bold">TW</text>
				{/* Arms */}
				<motion.rect
					x="20" y="110" width="22" height="60" rx="8"
					fill="#0f1624" stroke={ROBOT.cyan} strokeWidth="2"
					animate={{ rotate: [0, 8, 0, -8, 0] }}
					transition={{ duration: 4, repeat: Infinity }}
					style={{ transformOrigin: '31px 110px' }}
				/>
				<motion.rect
					x="158" y="110" width="22" height="60" rx="8"
					fill="#0f1624" stroke={ROBOT.cyan} strokeWidth="2"
					animate={{ rotate: [0, -8, 0, 8, 0] }}
					transition={{ duration: 4, repeat: Infinity }}
					style={{ transformOrigin: '169px 110px' }}
				/>
				{/* Legs */}
				<rect x="60" y="200" width="30" height="35" rx="6" fill="#0f1624" stroke={ROBOT.orange} strokeWidth="2" />
				<rect x="110" y="200" width="30" height="35" rx="6" fill="#0f1624" stroke={ROBOT.orange} strokeWidth="2" />
			</motion.g>
		</motion.svg>
		<motion.div
			className={styles.glow}
			animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
			transition={{ duration: 3, repeat: Infinity }}
		/>
	</div>
);

export default RobotAvatar;
