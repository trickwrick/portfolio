import React from 'react';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './Button.module.css';

export const Button = ({ text, handleButton, padding }) => {
	const { newTheme } = React.useContext(ThemeContext);
	return (
		<motion.button
			style={{
				color: `${newTheme.title}`,
				background: `${newTheme.linkHover}`,
				padding: `${padding}`,
			}}
			className={styles.buttonComponent}
			onClick={() => handleButton()}
			whileHover={{
				scale: 1.05,
				boxShadow: '0 8px 25px rgba(0, 240, 255, 0.4)',
			}}
			whileTap={{ scale: 0.95 }}
			transition={{ type: 'spring', stiffness: 400, damping: 17 }}
		>
			<span>{text}</span>
		</motion.button>
	);
};
