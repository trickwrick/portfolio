import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, viewportOnce } from '../Utils/animations';

const AnimatedSection = ({ children, className, delay = 0, id }) => {
	return (
		<motion.section
			id={id}
			className={className}
			initial="hidden"
			whileInView="visible"
			viewport={viewportOnce}
			variants={{
				hidden: fadeInUp.hidden,
				visible: {
					...fadeInUp.visible,
					transition: {
						...fadeInUp.visible.transition,
						delay,
					},
				},
			}}
		>
			{children}
		</motion.section>
	);
};

export default AnimatedSection;
