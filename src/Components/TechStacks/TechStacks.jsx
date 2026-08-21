import React, { useContext } from 'react';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './TechStacks.module.css';
import { Code, Palette, FileCode, Atom, Terminal, Server, Database, GitBranch, Globe } from 'lucide-react';
import { techStack } from '../../constants/constants';

const TechStacks = () => {
	const { newTheme, mode } = useContext(ThemeContext);
	
	const techIcons = {
		'React': Atom,
		'JavaScript': Code,
		'HTML': FileCode,
		'CSS': Palette,
		'Node.js': Terminal,
		'Express': Server,
		'MongoDB': Database,
		'Git': GitBranch,
		'REST APIs': Globe,
		'Netlify': Globe
	};

	const techColors = {
		'React': '#61dafb',
		'JavaScript': '#f7df1e',
		'HTML': '#e34f26',
		'CSS': '#1572b6',
		'Node.js': '#509941',
		'Express': mode === 'dark' ? '#ffffff' : '#000000',
		'MongoDB': '#47a248',
		'Git': '#f05032',
		'REST APIs': '#00d4aa',
		'Netlify': '#00c7b7'
	};

	return (
		<div>
			<h1
				style={{ color: `${newTheme.title}` }}
				className={styles.heading}
			>
				Tech Stack
			</h1>
			<div className={styles.borderBottom} />
			
			<div className={styles.techSection}>
				<h2 style={{ color: `${newTheme.title}` }} className={styles.sectionTitle}>
					Frontend
				</h2>
				<div className={styles.container}>
					{techStack.frontend.map((tech) => {
						const IconComponent = techIcons[tech] || Code;
						return (
							<div
								key={tech}
								style={{
									background: newTheme.highlightBackground,
									border: `1px solid ${newTheme.line}`,
								}}
								className={styles.logoWrapper}
							>
								<IconComponent size={32} color={techColors[tech] || '#667eea'} />
								<span style={{ color: newTheme.para }}>{tech}</span>
							</div>
						);
					})}
				</div>
			</div>

			<div className={styles.techSection}>
				<h2 style={{ color: `${newTheme.title}` }} className={styles.sectionTitle}>
					Backend
				</h2>
				<div className={styles.container}>
					{techStack.backend.map((tech) => {
						const IconComponent = techIcons[tech] || Server;
						return (
							<div
								key={tech}
								style={{
									background: newTheme.highlightBackground,
									border: `1px solid ${newTheme.line}`,
								}}
								className={styles.logoWrapper}
							>
								<IconComponent size={32} color={techColors[tech] || '#667eea'} />
								<span style={{ color: newTheme.para }}>{tech}</span>
							</div>
						);
					})}
				</div>
			</div>

			<div className={styles.techSection}>
				<h2 style={{ color: `${newTheme.title}` }} className={styles.sectionTitle}>
					Tools & Deployment
				</h2>
				<div className={styles.container}>
					{techStack.tools.map((tech) => {
						const IconComponent = techIcons[tech] || Globe;
						return (
							<div
								key={tech}
								style={{
									background: newTheme.highlightBackground,
									border: `1px solid ${newTheme.line}`,
								}}
								className={styles.logoWrapper}
							>
								<IconComponent size={32} color={techColors[tech] || '#667eea'} />
								<span style={{ color: newTheme.para }}>{tech}</span>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default TechStacks;
