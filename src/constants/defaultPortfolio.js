import { projects } from './Projects';
import { greeting, myName, intro, aboutMe, keyStrengths, projectsHeading, techStack } from './constants';
import { SOCIAL } from './links';

export const defaultPortfolio = {
	profile: {
		greeting,
		name: myName,
		intro,
		aboutMe,
		keyStrengths: [...keyStrengths],
		projectsHeading,
		profileImage: '',
	},
	social: { ...SOCIAL },
	techStack: {
		frontend: [...techStack.frontend],
		backend: [...techStack.backend],
		tools: [...techStack.tools],
	},
	experiences: [
		{
			company: 'Freelance',
			position: 'Full Stack Web Developer',
			logo: '💻',
			type: 'Remote',
			location: 'India',
			duration: '2022 – Present',
			description:
				'Building modern web applications for clients across various domains. Specializing in React-based frontends, REST API integrations, and responsive UI design.',
			skills: ['React', 'JavaScript', 'Node.js', 'HTML', 'CSS', 'MongoDB'],
		},
		{
			company: 'Self Learning',
			position: 'Web Development Journey',
			logo: '🚀',
			type: 'Personal Growth',
			location: 'India',
			duration: '2021 – 2022',
			description:
				'Completed intensive hands-on learning in full stack web development. Built multiple solo and team projects using React, Node.js, MongoDB, and Express.',
			skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
		},
	],
	projects: projects.map((p) => ({ ...p, technologies: [...p.technologies] })),
};
