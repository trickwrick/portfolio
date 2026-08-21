import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeContext } from '../../ContextProvider/ThemeContext';
import styles from './Contact.module.css';
import { Phone, Mail, Twitter, Github, Linkedin, Send } from 'lucide-react';
import { usePortfolio } from '../../ContextProvider/PortfolioContext';
import { staggerContainer, fadeInUp, slideInRight } from '../../Utils/animations';

const Contact = () => {
	const { portfolio } = usePortfolio();
	const SOCIAL = portfolio.social;
	const { newTheme } = useContext(ThemeContext);
	const [formData, setFormData] = useState({ name: '', email: '', message: '' });
	const [isSent, setIsSent] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const currentYear = new Date().getFullYear();

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		setError('');
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});
			const data = await response.json();
			if (!response.ok) throw new Error(data.error || 'Failed to send message');
			setIsSent(true);
			setFormData({ name: '', email: '', message: '' });
		} catch (err) {
			setError(err.message || 'Something went wrong. Please try again.');
		} finally {
			setIsLoading(false);
		}
	};

	const inputStyle = {
		background: newTheme.highlightBackground,
		border: `1px solid ${newTheme.line}`,
		color: newTheme.title,
	};

	return (
		<section id="contact" className={styles.contactSection}>
			<div className={styles.container}>
				<motion.div
					className={styles.left}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
					variants={staggerContainer}
				>
					<motion.h1 className={styles.title} style={{ color: newTheme.title }} variants={fadeInUp}>
						Let's Start a Conversation
					</motion.h1>
					<motion.p className={styles.paragraph} style={{ color: newTheme.para }} variants={fadeInUp}>
						I'm always excited to connect with fellow developers, potential employers, or anyone passionate about technology. Whether you have a question, a project proposal, or just want to say hello, my inbox is waiting.
					</motion.p>
					<motion.div className={styles.contactInfo} variants={staggerContainer}>
						<motion.a
							href={`mailto:${SOCIAL.email}`}
							className={styles.infoItem}
							style={{ color: newTheme.para }}
							variants={fadeInUp}
							whileHover={{ x: 5, color: '#00f0ff' }}
						>
							<Mail size={20} /> {SOCIAL.email}
						</motion.a>
						<motion.a
							href={`tel:${SOCIAL.phone.replace(/\s/g, '')}`}
							className={styles.infoItem}
							style={{ color: newTheme.para }}
							variants={fadeInUp}
							whileHover={{ x: 5, color: '#00f0ff' }}
						>
							<Phone size={20} /> {SOCIAL.phone}
						</motion.a>
					</motion.div>
					<motion.div className={styles.contactOptions} variants={fadeInUp}>
						{[
							{ href: SOCIAL.github, Icon: Github, label: 'GitHub' },
							{ href: SOCIAL.linkedin, Icon: Linkedin, label: 'Linkedin' },
							{ href: SOCIAL.twitter, Icon: Twitter, label: 'Twitter' },
						].map(({ href, Icon, label }) => (
							<motion.a
								key={label}
								href={href}
								aria-label={label}
								rel="noreferrer"
								target="_blank"
								style={{ color: newTheme.sideIcons }}
								whileHover={{ scale: 1.2, y: -3, color: '#00f0ff' }}
								whileTap={{ scale: 0.9 }}
							>
								<Icon size={24} />
							</motion.a>
						))}
					</motion.div>
				</motion.div>

				<motion.div
					className={styles.right}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
					variants={slideInRight}
				>
					<AnimatePresence mode="wait">
						{isSent ? (
							<motion.div
								key="success"
								className={styles.successMessage}
								style={{
									background: newTheme.highlightBackground,
									border: `1px solid ${newTheme.line}`,
								}}
								initial={{ opacity: 0, scale: 0.8 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ type: 'spring', stiffness: 300 }}
							>
								<motion.div
									initial={{ scale: 0 }}
									animate={{ scale: 1 }}
									transition={{ delay: 0.2, type: 'spring' }}
									className={styles.successIcon}
								>
									✓
								</motion.div>
								<h2 style={{ color: newTheme.title }}>Thank you!</h2>
								<p style={{ color: newTheme.para }}>
									Your message has been sent successfully. I'll get back to you soon.
								</p>
							</motion.div>
						) : (
							<motion.form
								key="form"
								className={styles.contactForm}
								onSubmit={handleSubmit}
								variants={staggerContainer}
								initial="hidden"
								animate="visible"
							>
								{error && (
									<motion.p
										style={{ color: '#ef4444', marginBottom: '1rem' }}
										initial={{ opacity: 0, x: -10 }}
										animate={{ opacity: 1, x: 0 }}
									>
										{error}
									</motion.p>
								)}
								{['name', 'email'].map((field) => (
									<motion.div key={field} className={styles.formGroup} variants={fadeInUp}>
										<label htmlFor={field} style={{ color: newTheme.para }}>
											{field === 'name' ? 'Your Name' : 'Your Email'}
										</label>
										<input
											type={field === 'email' ? 'email' : 'text'}
											id={field}
											name={field}
											value={formData[field]}
											onChange={handleChange}
											required
											style={inputStyle}
										/>
									</motion.div>
								))}
								<motion.div className={styles.formGroup} variants={fadeInUp}>
									<label htmlFor="message" style={{ color: newTheme.para }}>
										Message
									</label>
									<textarea
										id="message"
										name="message"
										rows="5"
										value={formData.message}
										onChange={handleChange}
										required
										style={inputStyle}
									/>
								</motion.div>
								<motion.button
									type="submit"
									className={styles.submitButton}
									disabled={isLoading}
									variants={fadeInUp}
									whileHover={{ scale: 1.03, boxShadow: '0 8px 25px rgba(102,126,234,0.4)' }}
									whileTap={{ scale: 0.97 }}
								>
									{isLoading ? 'Sending...' : (
										<>
											<Send size={18} />
											Send Message
										</>
									)}
								</motion.button>
							</motion.form>
						)}
					</AnimatePresence>
				</motion.div>
			</div>
			<footer className={styles.footer}>
				<div style={{ background: newTheme.line }} className={styles.line} />
				<motion.div
					style={{ color: newTheme.para }}
					className={styles.copyright}
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
				>
					Designed & Built by Trickwrick © {currentYear}
				</motion.div>
			</footer>
		</section>
	);
};

export default Contact;
