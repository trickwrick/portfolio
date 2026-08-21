const { getPortfolio, savePortfolio } = require('../../server/storage');
const { setCors, parseBody, requireAuth } = require('../_lib/http');

module.exports = (req, res) => {
	setCors(res);
	if (req.method === 'OPTIONS') return res.status(200).end();

	try {
		requireAuth(req);

		if (req.method === 'GET') {
			return res.status(200).json({ portfolio: getPortfolio() });
		}

		if (req.method === 'PUT') {
			const body = parseBody(req);
			try {
				const updated = savePortfolio(body);
				return res.status(200).json({ success: true, portfolio: updated });
			} catch (err) {
				return res.status(500).json({
					error: 'Save failed on cloud. Local dev par save hota hai — production ke liye database chahiye.',
					details: err.message,
				});
			}
		}

		return res.status(405).json({ error: 'Method not allowed' });
	} catch {
		return res.status(401).json({ error: 'Unauthorized' });
	}
};
