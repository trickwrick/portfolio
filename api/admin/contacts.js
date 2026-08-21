const { getContacts } = require('../../server/storage');
const { setCors, requireAuth } = require('../_lib/http');

module.exports = (req, res) => {
	setCors(res);
	if (req.method === 'OPTIONS') return res.status(200).end();
	if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

	try {
		requireAuth(req);
		return res.status(200).json({ contacts: getContacts() });
	} catch {
		return res.status(401).json({ error: 'Unauthorized' });
	}
};
