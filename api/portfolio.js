const { getPortfolio } = require('../server/storage');

module.exports = (req, res) => {
	res.setHeader('Access-Control-Allow-Origin', '*');
	if (req.method !== 'GET') {
		return res.status(405).json({ error: 'Method not allowed' });
	}
	const portfolio = getPortfolio();
	res.json({ portfolio });
};
