import React, { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./Home.module.css";
import Card from "../Card/Card";
import SideIcons from "../SideIcons/SideIcons";
import About from "../About/About";
import TechStacks from "../TechStacks/TechStacks";
import RobotAvatar from "../RobotAvatar/RobotAvatar";
import Contact from "../Contact/Contact";
import Experiences from "../Experiences/Experiences";
import { ThemeContext } from "../../ContextProvider/ThemeContext";
import { usePortfolio } from "../../ContextProvider/PortfolioContext";
import { ROBOT } from "../../constants/colors";
import { CheckCircle, ArrowDown } from "lucide-react";
import {
	staggerContainer,
	fadeInUp,
	slideInLeft,
	slideInRight,
	slideInTopLeft,
	slideInBottomRight,
	scaleIn,
	viewportOnce,
} from "../../Utils/animations";

const Home = () => {
	const { portfolio } = usePortfolio();
	const { profile, projects } = portfolio;
	const { greeting, intro, name: myName, keyStrengths, projectsHeading } = profile;

	const { newTheme, mode } = React.useContext(ThemeContext);
	const { scrollY } = useScroll();
	const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.2]);

	useEffect(() => {
		document.body.style.backgroundColor = newTheme.background;
	}, [newTheme]);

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
					href="#projects"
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
				id="projects"
				className={`${styles.projects} ${styles.projectsTop}`}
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
					{projectsHeading}
				</motion.h1>
				<motion.div className={`${styles.borderBottom} ${styles.projectsHeadingLine}`} variants={scaleIn} />
				<div className={styles.projectsGrid}>
					{projects.map((item, index) => (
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
