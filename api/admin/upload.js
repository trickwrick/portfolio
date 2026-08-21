const { setCors, requireAuth } = require('../_lib/http');

module.exports = (req, res) => {
	setCors(res);
	if (req.method === 'OPTIONS') return res.status(200).end();
	if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

	try {
		requireAuth(req);
		return res.status(501).json({
			error: 'Image upload cloud par abhi supported nahi. Image URL paste karo ya local dev use karo.',
		});
	} catch {
		return res.status(401).json({ error: 'Unauthorized' });
	}
};
