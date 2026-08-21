const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const {
	getContacts,
	saveContact,
	getPortfolio,
	savePortfolio,
} = require('./storage');
const { upload } = require('./upload');
const multer = require('multer');
const { validateLogin, changePassword, getAdminInfo } = require('./auth');

const app = express();
const PORT = process.env.PORT || 5000;
const tokens = new Set();

app.use(cors());
app.use(express.json());

const authMiddleware = (req, res, next) => {
	const token = req.headers.authorization?.replace('Bearer ', '');
	if (!token || !tokens.has(token)) {
		return res.status(401).json({ error: 'Unauthorized' });
	}
	next();
};

const seedPortfolioIfNeeded = () => {
	const existing = getPortfolio();
	if (existing?.projects?.length > 0) return;

	const seedPath = path.join(__dirname, 'data', 'portfolio-seed.json');
	if (fs.existsSync(seedPath)) {
		const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
		savePortfolio(seed);
	}
};

seedPortfolioIfNeeded();

app.get('/api/health', (req, res) => {
	res.json({ status: 'ok', message: 'Trickwrick Portfolio API is running', timestamp: new Date().toISOString() });
});

app.post('/api/contact', async (req, res) => {
	try {
		const { name, email, message } = req.body || {};
		if (!name || !email || !message) {
			return res.status(400).json({ error: 'Name, email, and message are required' });
		}
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			return res.status(400).json({ error: 'Invalid email address' });
		}

		const contactData = {
			name: name.trim(),
			email: email.trim(),
			message: message.trim(),
			receivedAt: new Date().toISOString(),
		};

		saveContact(contactData);

		const resendKey = process.env.RESEND_API_KEY;
		const ownerEmail = process.env.CONTACT_EMAIL || 'trickwrick.dev@gmail.com';

		if (resendKey) {
			await fetch('https://api.resend.com/emails', {
				method: 'POST',
				headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
				body: JSON.stringify({
					from: 'Portfolio <onboarding@resend.dev>',
					to: [ownerEmail],
					reply_to: contactData.email,
					subject: `Portfolio Contact from ${contactData.name}`,
					html: `<h2>New Contact Message</h2><p><strong>Name:</strong> ${contactData.name}</p><p><strong>Email:</strong> ${contactData.email}</p><p><strong>Message:</strong></p><p>${contactData.message.replace(/\n/g, '<br>')}</p>`,
				}),
			});
		}

		return res.json({ success: true, message: 'Message sent successfully!' });
	} catch (error) {
		console.error('Contact API error:', error);
		return res.status(500).json({ error: 'Internal server error' });
	}
});

app.post('/api/admin/login', (req, res) => {
	const { adminId, password } = req.body || {};
	if (!adminId || !password) {
		return res.status(400).json({ error: 'Admin ID and password are required' });
	}
	if (!validateLogin(adminId, password)) {
		return res.status(401).json({ error: 'Invalid Admin ID or password' });
	}
	const token = crypto.randomBytes(32).toString('hex');
	tokens.add(token);
	return res.json({ success: true, token, admin: getAdminInfo() });
});

app.post('/api/admin/change-password', authMiddleware, (req, res) => {
	const { currentPassword, newPassword, confirmPassword } = req.body || {};
	if (!currentPassword || !newPassword || !confirmPassword) {
		return res.status(400).json({ error: 'All password fields are required' });
	}
	if (newPassword !== confirmPassword) {
		return res.status(400).json({ error: 'New password and confirm password do not match' });
	}
	try {
		changePassword(currentPassword, newPassword);
		return res.json({ success: true, message: 'Password changed successfully' });
	} catch (err) {
		return res.status(400).json({ error: err.message });
	}
});

app.get('/api/admin/me', authMiddleware, (req, res) => {
	res.json({ admin: getAdminInfo() });
});

app.get('/api/admin/contacts', authMiddleware, (req, res) => {
	res.json({ contacts: getContacts() });
});

app.get('/api/portfolio', (req, res) => {
	let portfolio = getPortfolio();
	if (!portfolio) {
		const file = path.join(__dirname, 'data', 'portfolio.json');
		if (fs.existsSync(file)) portfolio = JSON.parse(fs.readFileSync(file, 'utf8'));
	}
	res.json({ portfolio });
});

app.get('/api/admin/portfolio', authMiddleware, (req, res) => {
	res.json({ portfolio: getPortfolio() });
});

app.put('/api/admin/portfolio', authMiddleware, (req, res) => {
	const updated = savePortfolio(req.body);
	res.json({ success: true, portfolio: updated });
});

app.post('/api/admin/upload', authMiddleware, upload.single('image'), (req, res) => {
	try {
		if (!req.file) {
			return res.status(400).json({ error: 'No image file selected' });
		}
		return res.json({
			success: true,
			url: `/uploads/${req.file.filename}`,
		});
	} catch (error) {
		return res.status(500).json({ error: error.message || 'Upload failed' });
	}
});

app.use((err, req, res, next) => {
	if (err instanceof multer.MulterError) {
		if (err.code === 'LIMIT_FILE_SIZE') {
			return res.status(400).json({ error: 'Image must be under 5MB' });
		}
		return res.status(400).json({ error: err.message });
	}
	if (err) return res.status(400).json({ error: err.message });
	next();
});

app.get('/api/admin/stats', authMiddleware, (req, res) => {
	const portfolio = getPortfolio();
	const contacts = getContacts();
	res.json({
		totalMessages: contacts.length,
		totalProjects: portfolio?.projects?.length || 0,
		totalExperiences: portfolio?.experiences?.length || 0,
		lastMessage: contacts[0] || null,
	});
});

app.listen(PORT, () => {
	console.log(`API server running on http://localhost:${PORT}`);
});
