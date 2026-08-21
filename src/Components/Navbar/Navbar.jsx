import React, { useState, useContext, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ASSETS } from "../../constants/links";
import { ThemeContext } from "../../ContextProvider/ThemeContext";
import styles from "./Navbar.module.css";
import { Menu, X } from "lucide-react";
import { fadeInDown } from "../../Utils/animations";

const Navbar = () => {
	const { newTheme, mode, handleMode } = useContext(ThemeContext);
	const [isOpen, setIsOpen] = useState(false);
	const [hoveredLink, setHoveredLink] = useState(null);

	const baseUrl = useMemo(
		() =>
			typeof window !== "undefined"
				? `${window.location.origin}${(process.env.PUBLIC_URL || "").replace(/^\.\/?$/, "")}`
				: "#",
		[]
	);

	const toggleMenu = () => setIsOpen(!isOpen);

	const navLinks = [
		{ href: "#home", label: "Home" },
		{ href: "#about", label: "About" },
		{ href: "#experience", label: "Experience" },
		{ href: "#projects", label: "Projects" },
		{ href: "#techStacks", label: "Tech Stack" },
		{ href: "#contact", label: "Contact" },
	];

	const menuVariants = {
		closed: { opacity: 0, scale: 0.95, pointerEvents: "none" },
		open: {
			opacity: 1,
			scale: 1,
			pointerEvents: "all",
			transition: { staggerChildren: 0.08, delayChildren: 0.1 },
		},
	};

	const linkVariants = {
		closed: { opacity: 0, y: 20 },
		open: { opacity: 1, y: 0 },
	};

	return (
		<>
			<motion.nav
				className={styles.navContainer}
				style={{
					background: `${newTheme.background}cc`,
					boxShadow: `0 4px 30px ${newTheme.shadow}`,
				}}
				initial="hidden"
				animate="visible"
				variants={fadeInDown}
			>
				<div className={styles.navbar}>
					<motion.a
						href={baseUrl}
						className={styles.logo}
						whileHover={{ scale: 1.1, rotate: 5 }}
						whileTap={{ scale: 0.95 }}
					>
						<img src={ASSETS.LOGO} alt="Logo" />
					</motion.a>

					<div className={styles.desktopLinks}>
						{navLinks.map((link) => (
							<motion.a
								key={link.href}
								href={link.href}
								style={{ color: newTheme.title }}
								onHoverStart={() => setHoveredLink(link.href)}
								onHoverEnd={() => setHoveredLink(null)}
								whileHover={{ y: -2 }}
							>
								{link.label}
								{hoveredLink === link.href && (
									<motion.span
										className={styles.linkUnderline}
										layoutId="navUnderline"
										transition={{ type: "spring", stiffness: 380, damping: 30 }}
									/>
								)}
							</motion.a>
						))}
					</div>

					<div className={styles.actions}>
						<motion.button
							aria-label={mode === "dark" ? "Light Mode" : "Dark Mode"}
							className={styles.modeButton}
							onClick={handleMode}
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.9, rotate: 180 }}
						>
							<div
								className={styles.circle}
								style={
									mode === "light"
										? { background: "linear-gradient(40deg, #8983F7, #1c2931 70%)" }
										: {}
								}
							>
								<div
									className={styles.crescent}
									style={mode === "light" ? { transform: "scale(1)" } : {}}
								/>
							</div>
						</motion.button>
						<motion.button
							className={styles.hamburger}
							onClick={toggleMenu}
							style={{ color: newTheme.title }}
							whileTap={{ scale: 0.9 }}
						>
							<Menu size={28} />
						</motion.button>
					</div>
				</div>
			</motion.nav>

			<AnimatePresence>
				{isOpen && (
					<motion.div
						className={styles.mobileMenu}
						style={{ background: newTheme.menuBackground, color: newTheme.title }}
						initial="closed"
						animate="open"
						exit="closed"
						variants={menuVariants}
					>
						<motion.button
							className={styles.closeButton}
							onClick={toggleMenu}
							style={{ color: newTheme.title }}
							whileHover={{ rotate: 90 }}
						>
							<X size={32} />
						</motion.button>
						<div className={styles.mobileLinks}>
							{navLinks.map((link) => (
								<motion.a
									key={link.href}
									href={link.href}
									onClick={toggleMenu}
									variants={linkVariants}
									whileHover={{ scale: 1.05, color: "#00f0ff" }}
								>
									{link.label}
								</motion.a>
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default Navbar;
