const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');

const ensureDataDir = () => {
	if (!fs.existsSync(DATA_DIR)) {
		fs.mkdirSync(DATA_DIR, { recursive: true });
	}
};

const readJson = (file, fallback) => {
	try {
		if (fs.existsSync(file)) {
			return JSON.parse(fs.readFileSync(file, 'utf8'));
		}
	} catch (err) {
		console.error(`Error reading ${file}:`, err.message);
	}
	return fallback;
};

const writeJson = (file, data) => {
	ensureDataDir();
	fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
};

const getContacts = () => readJson(CONTACTS_FILE, []);

const saveContact = (contact) => {
	const contacts = getContacts();
	const entry = {
		id: Date.now().toString(),
		...contact,
		receivedAt: contact.receivedAt || new Date().toISOString(),
	};
	contacts.unshift(entry);
	writeJson(CONTACTS_FILE, contacts);
	return entry;
};

const deleteContact = (id) => {
	const contacts = getContacts().filter((c) => c.id !== id);
	writeJson(CONTACTS_FILE, contacts);
	return contacts;
};

const getPortfolio = () =>
	readJson(PORTFOLIO_FILE, null);

const savePortfolio = (data) => {
	writeJson(PORTFOLIO_FILE, data);
	return data;
};

module.exports = {
	getContacts,
	saveContact,
	deleteContact,
	getPortfolio,
	savePortfolio,
	CONTACTS_FILE,
	PORTFOLIO_FILE,
};
