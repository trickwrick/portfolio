const { validateLogin, getAdminInfo } = require('../_lib/auth');
const { signToken } = require('../_lib/jwt');
const { setCors, parseBody } = require('../_lib/http');

module.exports = (req, res) => {
	setCors(res);
	if (req.method === 'OPTIONS') return res.status(200).end();
	if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

	const { adminId, password } = parseBody(req);
	if (!adminId || !password) {
		return res.status(400).json({ error: 'Admin ID and password are required' });
	}
	if (!validateLogin(adminId, password)) {
		return res.status(401).json({ error: 'Invalid Admin ID or password' });
	}

	const token = signToken({ role: 'admin', adminId: getAdminInfo().adminId });
	return res.status(200).json({ success: true, token, admin: getAdminInfo() });
};
