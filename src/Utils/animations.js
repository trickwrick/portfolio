export const fadeInUp = {
	hidden: { opacity: 0, y: 60 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	},
};

export const fadeInDown = {
	hidden: { opacity: 0, y: -50 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
	},
};

export const fadeIn = {
	hidden: { opacity: 0 },
	visible: { opacity: 1, transition: { duration: 0.5 } },
};

export const scaleIn = {
	hidden: { opacity: 0, scale: 0.7 },
	visible: {
		opacity: 1,
		scale: 1,
		transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
	},
};

export const slideInLeft = {
	hidden: { opacity: 0, x: -100, rotate: -5 },
	visible: {
		opacity: 1,
		x: 0,
		rotate: 0,
		transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
	},
};

export const slideInRight = {
	hidden: { opacity: 0, x: 100, rotate: 5 },
	visible: {
		opacity: 1,
		x: 0,
		rotate: 0,
		transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
	},
};

export const slideInTopLeft = {
	hidden: { opacity: 0, x: -80, y: -80 },
	visible: {
		opacity: 1,
		x: 0,
		y: 0,
		transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
	},
};

export const slideInBottomRight = {
	hidden: { opacity: 0, x: 80, y: 80 },
	visible: {
		opacity: 1,
		x: 0,
		y: 0,
		transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
	},
};

export const slideInTop = {
	hidden: { opacity: 0, y: -80 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	},
};

export const slideInBottom = {
	hidden: { opacity: 0, y: 80 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	},
};

export const rotateIn = {
	hidden: { opacity: 0, rotate: -180, scale: 0.5 },
	visible: {
		opacity: 1,
		rotate: 0,
		scale: 1,
		transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
	},
};

export const zoomFromCorner = {
	hidden: { opacity: 0, scale: 0, x: 50, y: 50 },
	visible: {
		opacity: 1,
		scale: 1,
		x: 0,
		y: 0,
		transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	},
};

export const staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.15, delayChildren: 0.1 },
	},
};

export const staggerFast = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.08, delayChildren: 0.05 },
	},
};

export const viewportOnce = {
	once: true,
	amount: 0.15,
	margin: '-40px',
};

export const sectionVariants = [
	slideInLeft,
	slideInRight,
	slideInTopLeft,
	slideInBottomRight,
	slideInTop,
	slideInBottom,
];
