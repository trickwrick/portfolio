export const greeting = 'Hi, I\'m';
export const myName = 'Trickwrick';
export const intro = 'A passionate Full Stack Web Developer who loves building modern, responsive web applications. I specialize in creating clean UI systems, scalable solutions, and turning ideas into real-world digital products.';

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
