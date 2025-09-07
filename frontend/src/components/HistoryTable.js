import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AnalysisResult from './AnalysisResult';

const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

export default function HistoryTable() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    const { data } = await axios.get(`${API_BASE}/resumes`);
    setRows(data);
  };

  useEffect(() => { load(); }, []);

  const openDetails = async (id) => {
    const { data } = await axios.get(`${API_BASE}/resumes/${id}`);
    setSelected(data);
  };

  return (
    <div className="section">
      <h2>Previously Analyzed Resumes</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>File</th>
            <th>Created</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.name || '-'}</td>
              <td>{r.email || '-'}</td>
              <td>{r.file_name}</td>
              <td>{new Date(r.created_at).toLocaleString()}</td>
              <td><button onClick={() => openDetails(r.id)}>Details</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="section">
          <h3>Details (ID: {selected.id})</h3>
          <AnalysisResult analysis={selected.analysis} fileName={selected.file_name} />
          <button onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
}
