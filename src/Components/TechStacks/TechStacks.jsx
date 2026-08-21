import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './TechStacks.module.css';
import { Code, Palette, FileCode, Atom, Terminal, Server, Database, GitBranch, Globe } from 'lucide-react';
import { usePortfolio } from '../../ContextProvider/PortfolioContext';
import { staggerContainer, fadeInUp, viewportOnce } from '../../Utils/animations';

const TechStacks = () => {
	const { portfolio } = usePortfolio();
	const techStack = portfolio.techStack;
	const { newTheme, mode } = useContext(ThemeContext);

	const techIcons = {
		React: Atom,
		JavaScript: Code,
		HTML: FileCode,
		CSS: Palette,
		'Node.js': Terminal,
		Express: Server,
		MongoDB: Database,
		Git: GitBranch,
		'REST APIs': Globe,
		Netlify: Globe,
	};

	const techColors = {
		React: '#61dafb',
		JavaScript: '#f7df1e',
		HTML: '#e34f26',
		CSS: '#1572b6',
		'Node.js': '#509941',
		Express: mode === 'dark' ? '#ffffff' : '#000000',
		MongoDB: '#47a248',
		Git: '#f05032',
		'REST APIs': '#00d4aa',
		Netlify: '#00c7b7',
	};

	const sections = [
		{ title: 'Frontend', items: techStack.frontend },
		{ title: 'Backend', items: techStack.backend },
		{ title: 'Tools & Deployment', items: techStack.tools },
	];

	return (
		<motion.div
			initial="hidden"
			whileInView="visible"
			viewport={viewportOnce}
			variants={staggerContainer}
		>
			<motion.h1
				style={{ color: newTheme.title }}
				className={styles.heading}
				variants={fadeInUp}
			>
				Tech Stack
			</motion.h1>
			<motion.div className={styles.borderBottom} variants={fadeInUp} />

			{sections.map((section) => (
				<motion.div key={section.title} className={styles.techSection} variants={fadeInUp}>
					<h2 style={{ color: newTheme.title }} className={styles.sectionTitle}>
						{section.title}
					</h2>
					<motion.div className={styles.container} variants={staggerContainer}>
						{section.items.map((tech) => {
							const IconComponent = techIcons[tech] || Code;
							return (
								<motion.div
									key={tech}
									style={{
										background: newTheme.highlightBackground,
										border: `1px solid ${newTheme.line}`,
									}}
									className={styles.logoWrapper}
									variants={fadeInUp}
									whileHover={{
										scale: 1.08,
										y: -5,
										boxShadow: '0 10px 30px rgba(0, 240, 255, 0.2)',
									}}
									whileTap={{ scale: 0.95 }}
								>
									<motion.div
										whileHover={{ rotate: 360 }}
										transition={{ duration: 0.6 }}
									>
										<IconComponent size={32} color={techColors[tech] || '#00f0ff'} />
									</motion.div>
									<span style={{ color: newTheme.para }}>{tech}</span>
								</motion.div>
							);
						})}
					</motion.div>
				</motion.div>
			))}
		</motion.div>
	);
};

export default TechStacks;
