import React from 'react';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './SideIcons.module.css';
import { Linkedin, Github, Instagram, Twitter } from 'lucide-react';
import { usePortfolio } from '../../ContextProvider/PortfolioContext';
import { staggerContainer, fadeInUp } from '../../Utils/animations';

const SideIcons = () => {
	const { portfolio } = usePortfolio();
	const SOCIAL = portfolio.social;
	const { newTheme } = React.useContext(ThemeContext);

	const icons = [
		{ href: SOCIAL.linkedin, Icon: Linkedin, label: 'Linkedin' },
		{ href: SOCIAL.github, Icon: Github, label: 'GitHub' },
		{ href: SOCIAL.instagram, Icon: Instagram, label: 'Instagram' },
		{ href: SOCIAL.twitter, Icon: Twitter, label: 'Twitter' },
	];

	return (
		<div className={styles.container}>
			<motion.div
				className={styles.icons}
				style={{ right: 0, color: newTheme.sideIcons }}
				initial="hidden"
				animate="visible"
				variants={staggerContainer}
			>
				<div className={styles.rightEmail}>
					{icons.map(({ href, Icon, label }) => (
						<motion.li key={label} variants={fadeInUp}>
							<motion.a
								href={href}
								aria-label={label}
								target="_blank"
								rel="noreferrer"
								whileHover={{ scale: 1.2, y: -5, color: '#00f0ff' }}
								whileTap={{ scale: 0.9 }}
							>
								<Icon size={20} />
							</motion.a>
						</motion.li>
					))}
				</div>
			</motion.div>
		</div>
	);
};

export default SideIcons;
