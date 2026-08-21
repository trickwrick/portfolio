import React from "react";
import { motion } from "framer-motion";
import { ThemeContext } from "../../ContextProvider/ThemeContext";
import styles from "./About.module.css";
import { usePortfolio } from "../../ContextProvider/PortfolioContext";
import { slideInLeft, slideInRight, staggerContainer, viewportOnce } from "../../Utils/animations";

const About = () => {
	const { portfolio } = usePortfolio();
	const { aboutMe } = portfolio.profile;
	const { newTheme } = React.useContext(ThemeContext);

	return (
		<div id="about" className={styles.wrapper}>
			<motion.div
				className={styles.container}
				style={{
					background: newTheme.highlightBackground,
					border: `1px solid ${newTheme.line}`,
					boxShadow: `0 10px 40px ${newTheme.shadow}`,
				}}
				initial="hidden"
				whileInView="visible"
				viewport={viewportOnce}
				variants={staggerContainer}
			>
				<motion.div className={styles.first} variants={slideInLeft}>
					<motion.img
						src="developer.png"
						alt="About Trickwrick"
						whileHover={{ scale: 1.03 }}
						transition={{ duration: 0.3 }}
					/>
				</motion.div>
				<motion.div className={styles.second} variants={slideInRight}>
					<h1 style={{ color: newTheme.title }} className={styles.heading}>
						About Me
					</h1>
					<div className={styles.borderBottom} />
					<p style={{ color: newTheme.para }} className={styles.aboutMe}>
						{aboutMe.split("\n\n").map((para, i) => (
							<React.Fragment key={i}>
								{para}
								{i < aboutMe.split("\n\n").length - 1 && (
									<>
										<br />
										<br />
									</>
								)}
							</React.Fragment>
						))}
					</p>
				</motion.div>
			</motion.div>
		</div>
	);
};

export default About;
