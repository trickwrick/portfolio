import React, { useContext } from 'react';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './Experiences.module.css';
import { Building2, Calendar, MapPin } from 'lucide-react';

const Experiences = () => {
	const { newTheme, mode } = useContext(ThemeContext);
	
	const experiences = [
		{
			company: 'Freelance',
			position: 'Full Stack Web Developer',
			logo: '💻',
			type: 'Remote',
			location: 'India',
			duration: '2022 – Present',
			description: 'Building modern web applications for clients across various domains. Specializing in React-based frontends, REST API integrations, and responsive UI design. Delivering clean, scalable solutions with attention to performance and user experience.',
			skills: ['React', 'JavaScript', 'Node.js', 'HTML', 'CSS', 'MongoDB']
		},
		{
			company: 'Self Learning',
			position: 'Web Development Journey',
			logo: '🚀',
			type: 'Personal Growth',
			location: 'India',
			duration: '2021 – 2022',
			description: 'Completed intensive hands-on learning in full stack web development. Built multiple solo and team projects using React, Node.js, MongoDB, and Express. Gained strong experience in responsive design, API integration, Git, and agile workflows.',
			skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git']
		}
	];

	return (
		<div className={styles.experiences}>
			<h1
				style={{ color: `${newTheme.title}` }}
				className={styles.heading}
			>
				Experience
			</h1>
			<div className={styles.borderBottom} />

			<div className={styles.timeline}>
				{experiences.map((exp, index) => (
					<div key={index} className={styles.timelineItem}>
						<div className={styles.timelineMarker}>
							<div className={styles.companyLogo}>
								{exp.logo}
							</div>
						</div>
						
						<div className={styles.timelineContent} style={{
							background: newTheme.highlightBackground,
							border: `1px solid ${newTheme.line}`
						}}>
							<div className={styles.jobHeader}>
								<div className={styles.jobTitle}>
									<h3 style={{ color: `${newTheme.title}` }}>
										{exp.position}
									</h3>
									<div className={styles.companyInfo}>
										<Building2 size={16} />
										<span>{exp.company} {exp.type && `· ${exp.type}`}</span>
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
							
							<p className={styles.jobDescription} style={{ color: `${newTheme.para}` }}>
								{exp.description}
							</p>

							<div className={styles.skillsContainer}>
								{exp.skills.map((skill) => (
									<span key={skill} className={styles.skillChip} style={{
										background: `rgba(102, 126, 234, ${mode === 'dark' ? '0.1' : '0.05'})`,
										border: `1px solid rgba(102, 126, 234, ${mode === 'dark' ? '0.2' : '0.1'})`,
										color: mode === 'dark' ? '#a1a1e5' : '#5a6ac4'
									}}>
										{skill}
									</span>
								))}
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Experiences;
