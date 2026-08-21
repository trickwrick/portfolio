const { changePassword } = require('../_lib/auth');
const { setCors, parseBody, requireAuth } = require('../_lib/http');

module.exports = (req, res) => {
	setCors(res);
	if (req.method === 'OPTIONS') return res.status(200).end();
	if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

	try {
		requireAuth(req);
		const { currentPassword, newPassword, confirmPassword } = parseBody(req);
		if (!currentPassword || !newPassword || !confirmPassword) {
			return res.status(400).json({ error: 'All password fields are required' });
		}
		if (newPassword !== confirmPassword) {
			return res.status(400).json({ error: 'New password and confirm password do not match' });
		}
		changePassword(currentPassword, newPassword);
		return res.status(200).json({ success: true, message: 'Password changed successfully!' });
	} catch (err) {
		const status = err.message === 'Unauthorized' ? 401 : 400;
		return res.status(status).json({ error: err.message });
	}
};
