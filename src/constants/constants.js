export const greeting = 'Hi, I\'m';
export const myName = 'Trickwrick';
export const intro = 'A passionate Full Stack Web Developer who loves building modern, responsive web applications. I specialize in creating clean UI systems, scalable solutions, and turning ideas into real-world digital products.';

export const projectsHeading = "Few Things I've Build";

export const aboutMe = `I'm Trickwrick, a passionate Full Stack Web Developer who loves turning ideas into real websites and apps. My journey started with curiosity about how the web works, and it grew into a passion for building clean, modern, and user-friendly digital products.

I work with React, JavaScript, Node.js, and MongoDB to build full stack applications. I focus on responsive design, smooth UI, and writing code that is easy to maintain and scale.

I'm always learning new technologies and excited to collaborate on interesting projects. Whether it's a portfolio, business website, or web app — I love bringing creative ideas to life.`;

function calculateExperience(startYear = 2022, startMonth = 1) {
	const startDate = new Date(startYear, startMonth - 1);
	const now = new Date();
	let years = now.getFullYear() - startDate.getFullYear();
	let months = now.getMonth() - startDate.getMonth();
	if (months < 0) {
		years--;
		months += 12;
	}
	const decimal = months / 12;
	const experience = (years + decimal).toFixed(1);
	return `${experience}+ years of experience`;
}

export const keyStrengths = [
	calculateExperience(2022, 1),
	'React, JavaScript, HTML, CSS, Node.js',
	'Responsive & modern UI design',
	'Clean code & fast delivery'
];

export const techStack = {
	frontend: ['React', 'JavaScript', 'HTML', 'CSS'],
	backend: ['Node.js', 'Express', 'MongoDB'],
	tools: ['Git', 'REST APIs', 'Netlify']
};
