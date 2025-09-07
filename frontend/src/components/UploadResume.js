import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

export default function UploadResume({ onAnalyzed }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!file) { setError('Please select a PDF file.'); return; }
    const form = new FormData();
    form.append('file', file);
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_BASE}/analyze`, form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onAnalyzed(data.record);
    } catch (err) {
      setError(err?.response?.data?.error || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section">
      <h2>Upload Resume (PDF)</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
        <div style={{ marginTop: 8 }}>
          <button disabled={loading}>{loading ? 'Analyzing...' : 'Analyze'}</button>
        </div>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
