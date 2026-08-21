import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./Home.module.css";
import Card from "../Card/Card";
import SideIcons from "../SideIcons/SideIcons";
import About from "../About/About";
import TechStacks from "../TechStacks/TechStacks";
import RobotAvatar from "../RobotAvatar/RobotAvatar";
import { Button } from "../Button/Button";
import Contact from "../Contact/Contact";
import Experiences from "../Experiences/Experiences";
import { ThemeContext } from "../../ContextProvider/ThemeContext";
import { usePortfolio } from "../../ContextProvider/PortfolioContext";
import { ROBOT } from "../../constants/colors";
import { Download, CheckCircle, ArrowDown } from "lucide-react";
import {
	staggerContainer,
	fadeInUp,
	slideInLeft,
	slideInRight,
	slideInTopLeft,
	slideInBottomRight,
	slideInBottom,
	scaleIn,
	rotateIn,
	viewportOnce,
} from "../../Utils/animations";

const Home = () => {
	const { portfolio } = usePortfolio();
	const { profile, social, projects } = portfolio;
	const { greeting, intro, name: myName, keyStrengths, projectsHeading } = profile;

	const [projectArray, setProjectArray] = useState(projects.slice(0, 3));
	const { newTheme, mode } = React.useContext(ThemeContext);
	const [location, setLocation] = useState(0);
	const { scrollY } = useScroll();
	const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.2]);

	useEffect(() => {
		setProjectArray(projects.slice(0, 3));
	}, [projects]);

	useEffect(() => {
		document.body.style.backgroundColor = newTheme.background;
	}, [newTheme]);

	const handleShowMoreBtn = () => {
		if (projects.length === projectArray.length) {
			setProjectArray(projects.slice(0, 3));
			window.scrollTo({ top: location, behavior: "smooth" });
		} else {
			setProjectArray(projects);
			setLocation(window.pageYOffset);
		}
	};

	const nameLetters = myName.split("");

	return (
		<div>
			<SideIcons />

			<motion.div
				id="home"
				className={styles.profile}
				style={{ opacity: heroOpacity }}
			>
				<motion.div
					className={styles.leftPane}
					initial="hidden"
					animate="visible"
					variants={slideInLeft}
				>
					<RobotAvatar />
					<motion.div
						className={styles.resumeButtonContainer}
						initial={{ opacity: 0, y: 30, x: -20 }}
						animate={{ opacity: 1, y: 0, x: 0 }}
						transition={{ delay: 1, type: "spring" }}
					>
						<a href={social.resume} target="_blank" rel="noreferrer">
							<Button
								text={
									<span className={styles.resumeBtn}>
										<span>Download Resume</span>
										<Download size={16} />
									</span>
								}
								handleButton={() => {}}
							/>
						</a>
					</motion.div>
				</motion.div>

				<motion.div
					className={styles.rightPane}
					style={{ color: newTheme.para }}
					initial="hidden"
					animate="visible"
					variants={staggerContainer}
				>
					<h1>
						<motion.span className={styles.greeting} variants={fadeInUp}>
							{greeting}
						</motion.span>
						<div className={styles.name}>
							{nameLetters.map((letter, i) => (
								<motion.span
									key={i}
									className={styles.nameLetter}
									initial={{ opacity: 0, y: 60, rotateX: 90 }}
									animate={{ opacity: 1, y: 0, rotateX: 0 }}
									transition={{
										delay: 0.4 + i * 0.06,
										duration: 0.6,
										ease: [0.16, 1, 0.3, 1],
									}}
									whileHover={{
										scale: 1.15,
										textShadow: `0 0 20px ${ROBOT.cyan}`,
									}}
								>
									{letter === " " ? "\u00A0" : letter}
								</motion.span>
							))}
						</div>
					</h1>
					<motion.span className={styles.introText} variants={slideInRight}>
						{intro}
					</motion.span>
					<motion.div className={styles.keyStrengths} variants={staggerContainer}>
						{keyStrengths.map((strength, index) => (
							<motion.div
								key={index}
								className={styles.strengthItem}
								variants={index % 2 === 0 ? slideInLeft : slideInRight}
								whileHover={{
									scale: 1.05,
									x: index % 2 === 0 ? 8 : -8,
									boxShadow: `0 0 15px ${ROBOT.cyanDim}`,
								}}
								style={{
									background: `rgba(0, 240, 255, ${mode === "dark" ? "0.06" : "0.04"})`,
									border: `1px solid rgba(0, 240, 255, ${mode === "dark" ? "0.2" : "0.15"})`,
								}}
							>
								<CheckCircle size={16} color={ROBOT.cyan} />
								<span>{strength}</span>
							</motion.div>
						))}
					</motion.div>
				</motion.div>

				<motion.a
					href="#techStacks"
					className={styles.scrollIndicator}
					initial={{ opacity: 0, scale: 0 }}
					animate={{ opacity: 1, scale: 1, y: [0, 10, 0] }}
					transition={{
						opacity: { delay: 1.5 },
						scale: { delay: 1.5, type: "spring" },
						y: { duration: 1.8, repeat: Infinity },
					}}
				>
					<ArrowDown size={22} color={ROBOT.cyan} />
				</motion.a>
			</motion.div>

			<motion.div
				initial="hidden"
				whileInView="visible"
				viewport={viewportOnce}
				variants={fadeInUp}
			>
				<About />
			</motion.div>

			<motion.div
				id="techStacks"
				className={styles.techStacks}
				initial="hidden"
				whileInView="visible"
				viewport={viewportOnce}
				variants={slideInTopLeft}
			>
				<TechStacks />
			</motion.div>

			<motion.div
				id="experience"
				className={styles.experience}
				style={{ background: `${newTheme.highlightBackground}cc` }}
				initial="hidden"
				whileInView="visible"
				viewport={viewportOnce}
				variants={slideInRight}
			>
				<Experiences />
			</motion.div>

			<motion.div
				id="projects"
				className={styles.projects}
				initial="hidden"
				whileInView="visible"
				viewport={viewportOnce}
				variants={slideInBottom}
			>
				<motion.h1
					style={{ color: newTheme.title }}
					className={styles.heading}
					variants={rotateIn}
				>
					{projectsHeading}
				</motion.h1>
				<motion.div className={styles.borderBottom} variants={scaleIn} />
				<div className={styles.projectsGrid}>
					{projectArray.map((item, index) => (
						<motion.div
							key={item.title}
							initial="hidden"
							whileInView="visible"
							viewport={viewportOnce}
							variants={index % 3 === 0 ? slideInLeft : index % 3 === 1 ? fadeInUp : slideInRight}
							layout
						>
							<Card {...item} index={index} />
						</motion.div>
					))}
				</div>
				<motion.div
					className={styles.showMoreContainer}
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={viewportOnce}
				>
					<Button
						text={projects.length !== projectArray.length ? "Show More" : "Show Less"}
						handleButton={handleShowMoreBtn}
					/>
				</motion.div>
			</motion.div>

			<motion.div
				className={styles.contactWrapper}
				style={{ background: `${newTheme.highlightBackground}cc` }}
				initial="hidden"
				whileInView="visible"
				viewport={viewportOnce}
				variants={slideInBottomRight}
			>
				<Contact />
			</motion.div>
		</div>
	);
};

export default Home;
