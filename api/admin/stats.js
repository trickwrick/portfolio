const { getContacts, getPortfolio } = require('../../server/storage');
const { setCors, requireAuth } = require('../_lib/http');

module.exports = (req, res) => {
	setCors(res);
	if (req.method === 'OPTIONS') return res.status(200).end();
	if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

	try {
		requireAuth(req);
		const portfolio = getPortfolio();
		const contacts = getContacts();
		return res.status(200).json({
			totalMessages: contacts.length,
			totalProjects: portfolio?.projects?.length || 0,
			totalExperiences: portfolio?.experiences?.length || 0,
			lastMessage: contacts[0] || null,
		});
	} catch {
		return res.status(401).json({ error: 'Unauthorized' });
	}
};
