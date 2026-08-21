import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './Experiences.module.css';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { usePortfolio } from '../../ContextProvider/PortfolioContext';
import { staggerContainer, fadeInUp, slideInLeft, viewportOnce } from '../../Utils/animations';

const Experiences = () => {
	const { portfolio } = usePortfolio();
	const experiences = portfolio.experiences;
	const { newTheme, mode } = useContext(ThemeContext);

	return (
		<motion.div
			className={styles.experiences}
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
				Experience
			</motion.h1>
			<motion.div className={styles.borderBottom} variants={fadeInUp} />

			<div className={styles.timeline}>
				{experiences.map((exp, index) => (
					<motion.div
						key={index}
						className={styles.timelineItem}
						variants={slideInLeft}
						custom={index}
					>
						<div className={styles.timelineMarker}>
							<motion.div
								className={styles.companyLogo}
								whileHover={{ scale: 1.2, rotate: 10 }}
							>
								{exp.logo}
							</motion.div>
						</div>

						<motion.div
							className={styles.timelineContent}
							style={{
								background: newTheme.highlightBackground,
								border: `1px solid ${newTheme.line}`,
							}}
							whileHover={{
								scale: 1.02,
								boxShadow: '0 10px 30px rgba(0, 240, 255, 0.1)',
							}}
							transition={{ duration: 0.3 }}
						>
							<div className={styles.jobHeader}>
								<div className={styles.jobTitle}>
									<h3 style={{ color: newTheme.title }}>{exp.position}</h3>
									<div className={styles.companyInfo}>
										<Building2 size={16} />
										<span>
											{exp.company} {exp.type && `· ${exp.type}`}
										</span>
									</div>
								</div>

								<div className={styles.jobMeta}>
									<div className={styles.metaItem}>
										<Calendar size={14} />
										<span>{exp.duration}</span>
									</div>
									<div className={styles.metaItem}>
										<MapPin size={14} />
										<span>{exp.location}</span>
									</div>
								</div>
							</div>

							<p className={styles.jobDescription} style={{ color: newTheme.para }}>
								{exp.description}
							</p>

							<div className={styles.skillsContainer}>
								{exp.skills.map((skill, i) => (
									<motion.span
										key={skill}
										className={styles.skillChip}
										initial={{ opacity: 0, x: -10 }}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true }}
										transition={{ delay: i * 0.05 }}
										whileHover={{ scale: 1.1 }}
										style={{
											background: `rgba(0, 240, 255, ${mode === 'dark' ? '0.1' : '0.05'})`,
											border: `1px solid rgba(0, 240, 255, ${mode === 'dark' ? '0.2' : '0.1'})`,
											color: mode === 'dark' ? '#00f0ff' : '#0088aa',
										}}
									>
										{skill}
									</motion.span>
								))}
							</div>
						</motion.div>
					</motion.div>
				))}
			</div>
		</motion.div>
	);
};

export default Experiences;
