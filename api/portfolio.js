const fs = require('fs');
const path = require('path');
const { getPortfolio } = require('../server/storage');

module.exports = (req, res) => {
	res.setHeader('Access-Control-Allow-Origin', '*');
	if (req.method === 'OPTIONS') return res.status(200).end();
	if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

	let portfolio = getPortfolio();
	if (!portfolio) {
		const file = path.join(__dirname, '../server/data/portfolio.json');
		if (fs.existsSync(file)) {
			portfolio = JSON.parse(fs.readFileSync(file, 'utf8'));
		}
	}

	return res.status(200).json({ portfolio });
};
