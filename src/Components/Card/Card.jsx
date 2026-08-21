import React, { useContext, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ThemeContext } from "../../ContextProvider/ThemeContext";
import styles from "./Card.module.css";
import { Github, ExternalLink as ExternalLinkIcon } from "lucide-react";

const Card = (props) => {
	const { newTheme, mode } = useContext(ThemeContext);
	const { img, des, title, live, gitHub, technologies, index = 0 } = props;
	const ref = useRef(null);

	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
	const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
	const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
	const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

	const handleMouseMove = (e) => {
		if (!ref.current) return;
		const rect = ref.current.getBoundingClientRect();
		x.set((e.clientX - rect.left) / rect.width - 0.5);
		y.set((e.clientY - rect.top) / rect.height - 0.5);
	};

	const handleMouseLeave = () => {
		x.set(0);
		y.set(0);
	};

	return (
		<motion.div
			ref={ref}
			className={styles.card}
			style={{
				background: newTheme.highlightBackground,
				border: `1px solid ${newTheme.line}`,
				rotateX,
				rotateY,
				transformStyle: "preserve-3d",
			}}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.5, delay: index * 0.1 }}
			whileHover={{ boxShadow: "0 20px 40px rgba(0, 240, 255, 0.15)" }}
		>
			<div className={styles.image}>
				<motion.img
					src={img}
					alt={title}
					loading="lazy"
					whileHover={{ scale: 1.08 }}
					transition={{ duration: 0.4 }}
				/>
				<motion.div
					className={styles.colorDiv}
					initial={{ scaleX: 0 }}
					whileHover={{ scaleX: 1 }}
					transition={{ duration: 0.3 }}
				/>
			</div>

			<div className={styles.cardContent}>
				<h3 className={styles.title} style={{ color: newTheme.title }}>
					{title}
				</h3>
				<p className={styles.description} style={{ color: newTheme.para }}>
					{des}
				</p>
				<div className={styles.techContainer}>
					{technologies.map((tech, i) => (
						<motion.span
							key={tech}
							className={styles.techChip}
							initial={{ opacity: 0, scale: 0.8 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							whileHover={{ scale: 1.1 }}
							style={{
								background: `rgba(0, 240, 255, ${mode === "dark" ? "0.1" : "0.05"})`,
								border: `1px solid rgba(0, 240, 255, ${mode === "dark" ? "0.2" : "0.1"})`,
								color: mode === "dark" ? "#00f0ff" : "#0088aa",
							}}
						>
							{tech}
						</motion.span>
					))}
				</div>
				<div
					className={styles.linksContainer}
					style={{ borderTop: `1px solid ${newTheme.line}` }}
				>
					<motion.a
						href={live}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.linkButton}
						style={{ color: newTheme.title, border: `1px solid ${newTheme.line}` }}
						whileHover={{ scale: 1.05, backgroundColor: "rgba(102,126,234,0.1)" }}
						whileTap={{ scale: 0.98 }}
					>
						<ExternalLinkIcon size={18} />
						<span>Live Demo</span>
					</motion.a>
					<motion.a
						href={gitHub}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.linkButton}
						style={{ color: newTheme.title, border: `1px solid ${newTheme.line}` }}
						whileHover={{ scale: 1.05, backgroundColor: "rgba(102,126,234,0.1)" }}
						whileTap={{ scale: 0.98 }}
					>
						<Github size={18} />
						<span>GitHub</span>
					</motion.a>
				</div>
			</div>
		</motion.div>
	);
};

export default Card;
