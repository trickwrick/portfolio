module.exports = async (req, res) => {
	res.setHeader('Access-Control-Allow-Origin', '*');
	res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

	if (req.method === 'OPTIONS') {
		return res.status(200).end();
	}

	if (req.method !== 'POST') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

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

		const resendKey = process.env.RESEND_API_KEY;
		const ownerEmail = process.env.CONTACT_EMAIL || 'trickwrick.dev@gmail.com';

		if (resendKey) {
			const emailResponse = await fetch('https://api.resend.com/emails', {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${resendKey}`,
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					from: 'Portfolio <onboarding@resend.dev>',
					to: [ownerEmail],
					reply_to: contactData.email,
					subject: `Portfolio Contact from ${contactData.name}`,
					html: `
						<h2>New Contact Message</h2>
						<p><strong>Name:</strong> ${contactData.name}</p>
						<p><strong>Email:</strong> ${contactData.email}</p>
						<p><strong>Message:</strong></p>
						<p>${contactData.message.replace(/\n/g, '<br>')}</p>
					`,
				}),
			});

			if (!emailResponse.ok) {
				const errorData = await emailResponse.text();
				console.error('Resend error:', errorData);
				return res.status(500).json({ error: 'Failed to send email' });
			}
		} else {
			console.log('New contact message:', contactData);
		}

		try {
			const { saveContact } = require('../server/storage');
			saveContact(contactData);
		} catch (e) {
			console.log('Storage save skipped:', e.message);
		}

		return res.status(200).json({
			success: true,
			message: 'Message sent successfully!',
		});
	} catch (error) {
		console.error('Contact API error:', error);
		return res.status(500).json({ error: 'Internal server error' });
	}
};
