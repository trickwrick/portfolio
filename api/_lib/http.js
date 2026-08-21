const { verifyToken } = require('./jwt');

const setCors = (res) => {
	res.setHeader('Access-Control-Allow-Origin', '*');
	res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
};

const parseBody = (req) => {
	if (req.body && typeof req.body === 'object') return req.body;
	if (typeof req.body === 'string') {
		try {
			return JSON.parse(req.body);
		} catch {
			return {};
		}
	}
	return {};
};

const requireAuth = (req) => {
	const header = req.headers.authorization || '';
	const token = header.replace('Bearer ', '');
	const data = verifyToken(token);
	if (!data) throw new Error('Unauthorized');
	return data;
};

module.exports = { setCors, parseBody, requireAuth };
