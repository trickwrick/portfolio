const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ADMIN_FILE = path.join(__dirname, '../../server/data/admin.json');
const SALT = 'trickwrick-portfolio-admin';

const hashPassword = (password) =>
	crypto.scryptSync(password, SALT, 64).toString('hex');

const verifyPassword = (password, hash) => {
	try {
		const hashBuf = Buffer.from(hash, 'hex');
		const passBuf = crypto.scryptSync(password, SALT, 64);
		return crypto.timingSafeEqual(hashBuf, passBuf);
	} catch {
		return false;
	}
};

const getEnvAdmin = () => ({
	adminId: process.env.ADMIN_ID || 'TW001',
	password: process.env.ADMIN_PASSWORD || 'trickwrick123',
});

const getStoredAdmin = () => {
	try {
		if (fs.existsSync(ADMIN_FILE)) {
			return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8'));
		}
	} catch {
		/* use env fallback */
	}
	return null;
};

const validateLogin = (adminId, password) => {
	const stored = getStoredAdmin();
	if (stored) {
		if (adminId.trim().toUpperCase() !== stored.adminId.toUpperCase()) return false;
		return verifyPassword(password, stored.passwordHash);
	}
	const env = getEnvAdmin();
	return (
		adminId.trim().toUpperCase() === env.adminId.toUpperCase() &&
		password === env.password
	);
};

const changePassword = (currentPassword, newPassword) => {
	if (newPassword.length < 6) {
		throw new Error('New password must be at least 6 characters');
	}

	const stored = getStoredAdmin();
	if (stored) {
		if (!verifyPassword(currentPassword, stored.passwordHash)) {
			throw new Error('Current password is wrong');
		}
		stored.passwordHash = hashPassword(newPassword);
		fs.mkdirSync(path.dirname(ADMIN_FILE), { recursive: true });
		fs.writeFileSync(ADMIN_FILE, JSON.stringify(stored, null, 2), 'utf8');
		return stored;
	}

	const env = getEnvAdmin();
	if (currentPassword !== env.password) {
		throw new Error('Current password is wrong');
	}

	throw new Error(
		'Cloud deploy par password file save nahi hoti. Vercel dashboard → Settings → Environment Variables → ADMIN_PASSWORD update karo.'
	);
};

const getAdminInfo = () => {
	const stored = getStoredAdmin();
	if (stored) return { adminId: stored.adminId };
	return { adminId: getEnvAdmin().adminId };
};

module.exports = { validateLogin, changePassword, getAdminInfo };
