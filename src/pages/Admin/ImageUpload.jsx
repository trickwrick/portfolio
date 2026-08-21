import React, { useRef, useState } from 'react';
import styles from './ImageUpload.module.css';
import { Upload, Camera, ImageIcon, Loader2 } from 'lucide-react';

const ImageUpload = ({ label, value, onChange, token }) => {
	const fileRef = useRef(null);
	const cameraRef = useRef(null);
	const [uploading, setUploading] = useState(false);
	const [error, setError] = useState('');

	const uploadFile = async (file) => {
		if (!file) return;
		setError('');
		setUploading(true);
		try {
			const formData = new FormData();
			formData.append('image', file);

			const res = await fetch('/api/admin/upload', {
				method: 'POST',
				headers: { Authorization: `Bearer ${token}` },
				body: formData,
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Upload failed');
			onChange(data.url);
		} catch (err) {
			setError(err.message);
		} finally {
			setUploading(false);
			if (fileRef.current) fileRef.current.value = '';
			if (cameraRef.current) cameraRef.current.value = '';
		}
	};

	return (
		<div className={styles.wrapper}>
			<label className={styles.label}>{label}</label>

			{value && (
				<div className={styles.preview}>
					<img src={value} alt="Preview" />
				</div>
			)}

			<div className={styles.buttons}>
				<button
					type="button"
					className={styles.uploadBtn}
					disabled={uploading}
					onClick={() => fileRef.current?.click()}
				>
					{uploading ? <Loader2 size={16} className={styles.spin} /> : <Upload size={16} />}
					{uploading ? 'Uploading...' : 'Choose from Gallery / PC'}
				</button>

				<button
					type="button"
					className={styles.cameraBtn}
					disabled={uploading}
					onClick={() => cameraRef.current?.click()}
				>
					<Camera size={16} /> Take Photo (Mobile)
				</button>
			</div>

			{/* Gallery / PC — works on desktop file picker & mobile gallery */}
			<input
				ref={fileRef}
				type="file"
				accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
				className={styles.hiddenInput}
				onChange={(e) => uploadFile(e.target.files?.[0])}
			/>

			{/* Mobile camera */}
			<input
				ref={cameraRef}
				type="file"
				accept="image/*"
				capture="environment"
				className={styles.hiddenInput}
				onChange={(e) => uploadFile(e.target.files?.[0])}
			/>

			<div className={styles.urlRow}>
				<ImageIcon size={16} />
				<input
					type="text"
					placeholder="Or paste image URL"
					value={value || ''}
					onChange={(e) => onChange(e.target.value)}
				/>
			</div>

			<p className={styles.hint}>JPG, PNG, GIF, WEBP — max 5MB</p>
			{error && <p className={styles.error}>{error}</p>}
		</div>
	);
};

export default ImageUpload;
