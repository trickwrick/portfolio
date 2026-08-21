const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ADMIN_FILE = path.join(__dirname, 'data', 'admin.json');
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

const saveAdmin = (admin) => {
	fs.mkdirSync(path.dirname(ADMIN_FILE), { recursive: true });
	fs.writeFileSync(ADMIN_FILE, JSON.stringify(admin, null, 2), 'utf8');
};

const getAdmin = () => {
	if (fs.existsSync(ADMIN_FILE)) {
		return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8'));
	}

	const admin = {
		username: process.env.ADMIN_USERNAME || 'trickwrick',
		adminId: process.env.ADMIN_ID || 'TW001',
		passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'trickwrick123'),
	};
	saveAdmin(admin);
	return admin;
};

const validateLogin = (adminId, password) => {
	const admin = getAdmin();
	if (adminId.trim().toUpperCase() !== admin.adminId.toUpperCase()) return false;
	return verifyPassword(password, admin.passwordHash);
};

const changePassword = (currentPassword, newPassword) => {
	const admin = getAdmin();
	if (!verifyPassword(currentPassword, admin.passwordHash)) {
		throw new Error('Current password is wrong');
	}
	if (newPassword.length < 6) {
		throw new Error('New password must be at least 6 characters');
	}
	admin.passwordHash = hashPassword(newPassword);
	saveAdmin(admin);
	return admin;
};

const getAdminInfo = () => {
	const { adminId } = getAdmin();
	return { adminId };
};

module.exports = {
	validateLogin,
	changePassword,
	getAdminInfo,
};
