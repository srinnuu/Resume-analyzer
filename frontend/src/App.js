import React, { useState } from 'react';
import UploadResume from './components/UploadResume';
import HistoryTable from './components/HistoryTable';
import AnalysisResult from './components/AnalysisResult';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('live');
  const [latestRecord, setLatestRecord] = useState(null);

  return (
    <div className="container">
      <h1>Resume Analyzer</h1>
      <div className="tabs">
        <button className={activeTab==='live' ? 'active': ''} onClick={() => setActiveTab('live')}>Live Analysis</button>
        <button className={activeTab==='history' ? 'active': ''} onClick={() => setActiveTab('history')}>Historical Viewer</button>
      </div>

      {activeTab === 'live' && (
        <div>
          <UploadResume onAnalyzed={setLatestRecord} />
          {latestRecord && (
            <div className="section">
              <h2>Analysis Result</h2>
              <AnalysisResult analysis={latestRecord.analysis} fileName={latestRecord.file_name} />
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <HistoryTable />
      )}
    </div>
  );
}

export default App;
