const crypto = require('crypto');

const getSecret = () =>
	process.env.ADMIN_JWT_SECRET || process.env.ADMIN_PASSWORD || 'trickwrick-jwt-secret';

const signToken = (payload, expiresMs = 24 * 60 * 60 * 1000) => {
	const secret = getSecret();
	const data = { ...payload, exp: Date.now() + expiresMs };
	const payloadB64 = Buffer.from(JSON.stringify(data)).toString('base64url');
	const sig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
	return `${payloadB64}.${sig}`;
};

const verifyToken = (token) => {
	try {
		const secret = getSecret();
		const [payloadB64, sig] = token.split('.');
		if (!payloadB64 || !sig) return null;
		const expected = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
		if (sig !== expected) return null;
		const data = JSON.parse(Buffer.from(payloadB64, 'base64url').toString());
		if (data.exp < Date.now()) return null;
		return data;
	} catch {
		return null;
	}
};

module.exports = { signToken, verifyToken };
