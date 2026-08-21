import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Admin.module.css';
import ImageUpload from './ImageUpload';
import {
	LayoutDashboard,
	Mail,
	User,
	Briefcase,
	FolderKanban,
	Code2,
	LogOut,
	ExternalLink,
	Home,
	Lock,
	Save,
	Plus,
	Trash2,
	Pencil,
	KeyRound,
	Eye,
	EyeOff,
} from 'lucide-react';

const TABS = [
	{ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
	{ id: 'messages', label: 'Messages', icon: Mail },
	{ id: 'profile', label: 'Profile', icon: User, editable: true },
	{ id: 'about', label: 'About Me', icon: User, editable: true },
	{ id: 'projects', label: 'Projects', icon: FolderKanban, editable: true },
	{ id: 'experience', label: 'Experience', icon: Briefcase, editable: true },
	{ id: 'tech', label: 'Tech Stack', icon: Code2, editable: true },
	{ id: 'social', label: 'Social Links', icon: ExternalLink, editable: true },
	{ id: 'settings', label: 'Change Password', icon: KeyRound },
];

const parseJsonResponse = async (res) => {
	const text = await res.text();
	try {
		return JSON.parse(text);
	} catch {
		throw new Error('Server error — API response invalid. Redeploy ke baad try karo.');
	}
};

const PasswordInput = ({ value, onChange, placeholder, required, minLength, autoComplete, variant }) => {
	const [show, setShow] = useState(false);

	return (
		<div className={`${styles.passwordWrap} ${variant === 'login' ? styles.passwordWrapLogin : ''}`}>
			<input
				type={show ? 'text' : 'password'}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				required={required}
				minLength={minLength}
				autoComplete={autoComplete}
			/>
			<button
				type="button"
				className={styles.eyeBtn}
				onClick={() => setShow((s) => !s)}
				aria-label={show ? 'Hide password' : 'Show password'}
			>
				{show ? <EyeOff size={18} /> : <Eye size={18} />}
			</button>
		</div>
	);
};

const Admin = () => {
	const navigate = useNavigate();
	const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
	const [adminId, setAdminId] = useState('');
	const [password, setPassword] = useState('');
	const [adminInfo, setAdminInfo] = useState(null);
	const [loginError, setLoginError] = useState('');
	const [activeTab, setActiveTab] = useState('dashboard');
	const [stats, setStats] = useState(null);
	const [contacts, setContacts] = useState([]);
	const [draft, setDraft] = useState(null);
	const [loading, setLoading] = useState(false);
	const [saving, setSaving] = useState(false);
	const [saveMsg, setSaveMsg] = useState('');
	const [currentPassword, setCurrentPassword] = useState('');
	const [newPassword, setNewPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [pwdMsg, setPwdMsg] = useState('');
	const [pwdSaving, setPwdSaving] = useState(false);

	const apiFetch = useCallback(
		async (url, options = {}) => {
			const res = await fetch(url, {
				...options,
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`,
					...(options.headers || {}),
				},
			});
			if (res.status === 401) {
				localStorage.removeItem('adminToken');
				setToken('');
				throw new Error('Session expired');
			}
			const data = await parseJsonResponse(res);
			if (!res.ok) throw new Error(data.error || 'Request failed');
			return data;
		},
		[token]
	);

	const loadData = useCallback(async () => {
		if (!token) return;
		setLoading(true);
		try {
			const [statsData, contactsData, portfolioData, meData] = await Promise.all([
				apiFetch('/api/admin/stats'),
				apiFetch('/api/admin/contacts'),
				apiFetch('/api/admin/portfolio'),
				apiFetch('/api/admin/me'),
			]);
			setStats(statsData);
			setContacts(contactsData.contacts || []);
			setDraft(JSON.parse(JSON.stringify(portfolioData.portfolio)));
			setAdminInfo(meData.admin);
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	}, [token, apiFetch]);

	useEffect(() => {
		loadData();
	}, [loadData]);

	const handleLogin = async (e) => {
		e.preventDefault();
		setLoginError('');
		try {
			const res = await fetch('/api/admin/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ adminId, password }),
			});
			const data = await parseJsonResponse(res);
			if (!res.ok) throw new Error(data.error || 'Login failed');
			localStorage.setItem('adminToken', data.token);
			setToken(data.token);
			setAdminInfo(data.admin);
			setAdminId('');
			setPassword('');
		} catch (err) {
			setLoginError(err.message);
		}
	};

	const handleLogout = () => {
		localStorage.removeItem('adminToken');
		setToken('');
		setAdminInfo(null);
	};

	const handleChangePassword = async (e) => {
		e.preventDefault();
		setPwdMsg('');
		setPwdSaving(true);
		try {
			const data = await apiFetch('/api/admin/change-password', {
				method: 'POST',
				body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
			});
			setPwdMsg(data.message || 'Password changed successfully!');
			setCurrentPassword('');
			setNewPassword('');
			setConfirmPassword('');
		} catch (err) {
			setPwdMsg(err.message);
		} finally {
			setPwdSaving(false);
		}
	};

	const updateDraft = (updater) => {
		setDraft((prev) => {
			const next = JSON.parse(JSON.stringify(prev));
			updater(next);
			return next;
		});
	};

	const handleSave = async () => {
		setSaving(true);
		setSaveMsg('');
		try {
			const data = await apiFetch('/api/admin/portfolio', {
				method: 'PUT',
				body: JSON.stringify(draft),
			});
			setDraft(JSON.parse(JSON.stringify(data.portfolio)));
			setSaveMsg('Saved! Portfolio site par refresh karo changes dekhne ke liye.');
			setTimeout(() => setSaveMsg(''), 4000);
		} catch (err) {
			setSaveMsg('Save failed: ' + err.message);
		} finally {
			setSaving(false);
		}
	};

	const getFieldStatus = (value) => {
		if (!value || String(value).trim() === '' || value === '#') return 'empty';
		if (String(value).includes('9876543210')) return 'placeholder';
		return 'filled';
	};

	const isEditable = TABS.find((t) => t.id === activeTab)?.editable;

	if (!token) {
		return (
			<div className={styles.loginPage}>
				<form className={styles.loginBox} onSubmit={handleLogin}>
					<div className={styles.loginIcon}>
						<Lock size={32} />
					</div>
					<h1>Admin Login</h1>
					<input
						type="text"
						placeholder="Admin ID"
						value={adminId}
						onChange={(e) => setAdminId(e.target.value)}
						autoComplete="off"
						required
					/>
					<PasswordInput
						placeholder="Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						autoComplete="current-password"
						required
						variant="login"
					/>
					{loginError && <p className={styles.error}>{loginError}</p>}
					<button type="submit">Login</button>
					<button type="button" className={styles.backBtn} onClick={() => navigate('/')}>
						<Home size={16} /> Back to Portfolio
					</button>
				</form>
			</div>
		);
	}

	const renderContent = () => {
		if (activeTab === 'settings') {
			return (
				<form className={styles.settingsForm} onSubmit={handleChangePassword}>
					{adminInfo && (
						<div className={styles.adminInfoCard}>
							<p><strong>Admin ID:</strong> {adminInfo.adminId}</p>
						</div>
					)}
					<div className={styles.formGrid}>
						<div className={styles.editField}>
							<label>Current Password</label>
							<PasswordInput value={currentPassword}
								onChange={(e) => setCurrentPassword(e.target.value)} required />
						</div>
						<div className={styles.editField}>
							<label>New Password</label>
							<PasswordInput value={newPassword}
								onChange={(e) => setNewPassword(e.target.value)} minLength={6} required />
						</div>
						<div className={styles.editField}>
							<label>Confirm New Password</label>
							<PasswordInput value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)} minLength={6} required />
						</div>
					</div>
					<button type="submit" className={styles.saveBtn} disabled={pwdSaving}>
						<KeyRound size={16} /> {pwdSaving ? 'Updating...' : 'Change Password'}
					</button>
					{pwdMsg && (
						<p className={pwdMsg.includes('wrong') || pwdMsg.includes('failed') || pwdMsg.includes('match')
							? styles.error : styles.success}>{pwdMsg}</p>
					)}
				</form>
			);
		}

		if (loading && !draft) return <p className={styles.loading}>Loading...</p>;
		if (!draft) return null;

		switch (activeTab) {
			case 'dashboard':
				return (
					<div className={styles.statsGrid}>
						<div className={styles.statCard}>
							<Mail size={28} />
							<h3>{stats?.totalMessages || 0}</h3>
							<p>Contact Messages</p>
						</div>
						<div className={styles.statCard}>
							<FolderKanban size={28} />
							<h3>{stats?.totalProjects || 0}</h3>
							<p>Projects</p>
						</div>
						<div className={styles.statCard}>
							<Briefcase size={28} />
							<h3>{stats?.totalExperiences || 0}</h3>
							<p>Experiences</p>
						</div>
						{stats?.lastMessage && (
							<div className={styles.recentCard}>
								<h4>Latest Message</h4>
								<p><strong>{stats.lastMessage.name}</strong> — {stats.lastMessage.email}</p>
								<p className={styles.msgPreview}>{stats.lastMessage.message}</p>
							</div>
						)}
					</div>
				);

			case 'messages':
				return contacts.length === 0 ? (
					<p className={styles.empty}>No contact messages yet.</p>
				) : (
					<div className={styles.messageList}>
						{contacts.map((c) => (
							<div key={c.id} className={styles.messageCard}>
								<div className={styles.messageHeader}>
									<div>
										<strong>{c.name}</strong>
										<span>{c.email}</span>
									</div>
									<span className={styles.date}>
										{new Date(c.receivedAt).toLocaleString()}
									</span>
								</div>
								<p>{c.message}</p>
							</div>
						))}
					</div>
				);

			case 'profile':
				return (
					<div className={styles.formGrid}>
						<ImageUpload
							label="Profile Photo"
							value={draft.profile.profileImage || ''}
							token={token}
							onChange={(v) => updateDraft((d) => { d.profile.profileImage = v; })}
						/>
						<EditInput label="Greeting" value={draft.profile.greeting}
							onChange={(v) => updateDraft((d) => { d.profile.greeting = v; })} />
						<EditInput label="Name" value={draft.profile.name}
							onChange={(v) => updateDraft((d) => { d.profile.name = v; })} />
						<EditInput label="Projects Heading" value={draft.profile.projectsHeading}
							onChange={(v) => updateDraft((d) => { d.profile.projectsHeading = v; })} />
						<EditTextarea label="Intro" value={draft.profile.intro} full
							onChange={(v) => updateDraft((d) => { d.profile.intro = v; })} />
						<EditTextarea label="Key Strengths (one per line)" value={draft.profile.keyStrengths.join('\n')} full
							onChange={(v) => updateDraft((d) => {
								d.profile.keyStrengths = v.split('\n').map((s) => s.trim()).filter(Boolean);
							})} />
					</div>
				);

			case 'about':
				return (
					<EditTextarea label="About Me" value={draft.profile.aboutMe} full
						onChange={(v) => updateDraft((d) => { d.profile.aboutMe = v; })} />
				);

			case 'projects':
				return (
					<div className={styles.editList}>
						{draft.projects.map((p, i) => (
							<div key={i} className={styles.editCard}>
								<div className={styles.editCardHeader}>
									<h4>Project {i + 1}: {p.title || 'Untitled'}</h4>
									<button type="button" className={styles.dangerBtn}
										onClick={() => updateDraft((d) => { d.projects.splice(i, 1); })}>
										<Trash2 size={14} /> Remove
									</button>
								</div>
								<div className={styles.formGrid}>
									<EditInput label="Title" value={p.title}
										onChange={(v) => updateDraft((d) => { d.projects[i].title = v; })} />
									<ImageUpload
										label="Project Image"
										value={p.img}
										token={token}
										onChange={(v) => updateDraft((d) => { d.projects[i].img = v; })}
									/>
									<EditInput label="Live Link" value={p.live}
										onChange={(v) => updateDraft((d) => { d.projects[i].live = v; })} />
									<EditInput label="GitHub Link" value={p.gitHub}
										onChange={(v) => updateDraft((d) => { d.projects[i].gitHub = v; })} />
									<EditTextarea label="Description" value={p.des} full
										onChange={(v) => updateDraft((d) => { d.projects[i].des = v; })} />
									<EditInput label="Technologies (comma separated)" value={p.technologies?.join(', ') || ''} full
										onChange={(v) => updateDraft((d) => {
											d.projects[i].technologies = v.split(',').map((s) => s.trim()).filter(Boolean);
										})} />
								</div>
							</div>
						))}
						<button type="button" className={styles.addBtn}
							onClick={() => updateDraft((d) => {
								d.projects.push({ title: '', des: '', img: '', live: '', gitHub: '', demo: '', technologies: [] });
							})}>
							<Plus size={16} /> Add Project
						</button>
					</div>
				);

			case 'experience':
				return (
					<div className={styles.editList}>
						{draft.experiences.map((exp, i) => (
							<div key={i} className={styles.editCard}>
								<div className={styles.editCardHeader}>
									<h4>{exp.position || 'Experience'} — {exp.company}</h4>
									<button type="button" className={styles.dangerBtn}
										onClick={() => updateDraft((d) => { d.experiences.splice(i, 1); })}>
										<Trash2 size={14} /> Remove
									</button>
								</div>
								<div className={styles.formGrid}>
									<EditInput label="Company" value={exp.company}
										onChange={(v) => updateDraft((d) => { d.experiences[i].company = v; })} />
									<EditInput label="Position" value={exp.position}
										onChange={(v) => updateDraft((d) => { d.experiences[i].position = v; })} />
									<EditInput label="Logo (emoji)" value={exp.logo || ''}
										onChange={(v) => updateDraft((d) => { d.experiences[i].logo = v; })} />
									<EditInput label="Type" value={exp.type}
										onChange={(v) => updateDraft((d) => { d.experiences[i].type = v; })} />
									<EditInput label="Location" value={exp.location}
										onChange={(v) => updateDraft((d) => { d.experiences[i].location = v; })} />
									<EditInput label="Duration" value={exp.duration}
										onChange={(v) => updateDraft((d) => { d.experiences[i].duration = v; })} />
									<EditTextarea label="Description" value={exp.description} full
										onChange={(v) => updateDraft((d) => { d.experiences[i].description = v; })} />
									<EditInput label="Skills (comma separated)" value={exp.skills?.join(', ') || ''} full
										onChange={(v) => updateDraft((d) => {
											d.experiences[i].skills = v.split(',').map((s) => s.trim()).filter(Boolean);
										})} />
								</div>
							</div>
						))}
						<button type="button" className={styles.addBtn}
							onClick={() => updateDraft((d) => {
								d.experiences.push({ company: '', position: '', logo: '💼', type: '', location: '', duration: '', description: '', skills: [] });
							})}>
							<Plus size={16} /> Add Experience
						</button>
					</div>
				);

			case 'tech':
				return (
					<div className={styles.formGrid}>
						{['frontend', 'backend', 'tools'].map((key) => (
							<EditInput key={key} label={key.charAt(0).toUpperCase() + key.slice(1) + ' (comma separated)'}
								value={draft.techStack[key]?.join(', ') || ''}
								onChange={(v) => updateDraft((d) => {
									d.techStack[key] = v.split(',').map((s) => s.trim()).filter(Boolean);
								})} full />
						))}
					</div>
				);

			case 'social':
				return (
					<div className={styles.formGrid}>
						{Object.keys(draft.social).map((key) => (
							<EditInput key={key} label={key}
								value={draft.social[key]}
								status={getFieldStatus(draft.social[key])}
								onChange={(v) => updateDraft((d) => { d.social[key] = v; })} />
						))}
					</div>
				);

			default:
				return null;
		}
	};

	return (
		<div className={styles.admin}>
			<aside className={styles.sidebar}>
				<h2>Trickwrick Admin</h2>
				<nav>
					{TABS.map(({ id, label, icon: Icon, editable }) => (
						<button
							key={id}
							className={activeTab === id ? styles.active : ''}
							onClick={() => setActiveTab(id)}
						>
							<Icon size={18} /> {label}
							{editable && <Pencil size={12} className={styles.editIcon} />}
							{id === 'messages' && contacts.length > 0 && (
								<span className={styles.badge}>{contacts.length}</span>
							)}
						</button>
					))}
				</nav>
				<div className={styles.sidebarFooter}>
					<button onClick={() => navigate('/')}><Home size={16} /> Portfolio</button>
					<button onClick={handleLogout}><LogOut size={16} /> Logout</button>
				</div>
			</aside>
			<main className={styles.main}>
				<header>
					<div>
						<h1>{TABS.find((t) => t.id === activeTab)?.label}</h1>
						{isEditable && (
							<span className={styles.editMode}><Pencil size={14} /> Edit Mode — changes save on button click</span>
						)}
					</div>
					<div className={styles.headerActions}>
						<button onClick={loadData} className={styles.refreshBtn}>Refresh</button>
						{isEditable && (
							<button onClick={handleSave} className={styles.saveBtn} disabled={saving}>
								<Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
							</button>
						)}
					</div>
				</header>
				{saveMsg && <p className={saveMsg.includes('failed') ? styles.error : styles.success}>{saveMsg}</p>}
				{renderContent()}
			</main>
		</div>
	);
};

const EditInput = ({ label, value, onChange, full, status }) => (
	<div className={`${styles.editField} ${full ? styles.full : ''}`}>
		<div className={styles.fieldTop}>
			<label>{label}</label>
			{status && <StatusBadge status={status} />}
		</div>
		<input type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} />
	</div>
);

const EditTextarea = ({ label, value, onChange, full }) => (
	<div className={`${styles.editField} ${full ? styles.full : ''}`}>
		<label>{label}</label>
		<textarea rows={full ? 8 : 4} value={value || ''} onChange={(e) => onChange(e.target.value)} />
	</div>
);

const StatusBadge = ({ status }) => {
	const labels = { filled: 'Filled', empty: 'Empty', placeholder: 'Placeholder' };
	return <span className={`${styles.status} ${styles[status]}`}>{labels[status]}</span>;
};

export default Admin;
