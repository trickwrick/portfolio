const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const multer = require('multer');

const UPLOAD_DIR = path.join(__dirname, '../public/uploads');
const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
	destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
	filename: (_req, file, cb) => {
		const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
		const name = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
		cb(null, name);
	},
});

const upload = multer({
	storage,
	limits: { fileSize: MAX_SIZE },
	fileFilter: (_req, file, cb) => {
		if (ALLOWED.includes(file.mimetype)) cb(null, true);
		else cb(new Error('Only JPG, PNG, GIF, WEBP images allowed'));
	},
});

module.exports = { upload, UPLOAD_DIR };
