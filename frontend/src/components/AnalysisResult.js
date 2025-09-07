import React from 'react';

export default function AnalysisResult({ analysis, fileName }) {
  if (!analysis) return null;
  const { personalDetails, resumeContent, skills, aiFeedback } = analysis;
  return (
    <div className="card">
      <p><strong>File:</strong> {fileName}</p>
      <div className="grid">
        <div>
          <h3>Personal Details</h3>
          <p><strong>Name:</strong> {personalDetails?.name || '-'}</p>
          <p><strong>Email:</strong> {personalDetails?.email || '-'}</p>
          <p><strong>Phone:</strong> {personalDetails?.phone || '-'}</p>
          <p><strong>LinkedIn:</strong> {personalDetails?.linkedin || '-'}</p>
        </div>
        <div>
          <h3>AI Feedback</h3>
          <p><strong>Rating:</strong> {aiFeedback?.rating ?? '-'}/10</p>
          <p><strong>Improvements:</strong></p>
          <ul>
            {(aiFeedback?.improvements || []).map((i, idx) => <li key={idx}>{i}</li>)}
          </ul>
          <p><strong>Suggested Skills:</strong></p>
          <div>
            {(aiFeedback?.suggestedSkills || []).map((s, idx) => <span className="badge" key={idx}>{s}</span>)}
          </div>
        </div>
      </div>
      <div>
        <h3>Summary</h3>
        <p>{resumeContent?.summary || '-'}</p>
      </div>
      <div className="grid">
        <div>
          <h3>Work Experience</h3>
          <ul>
            {(resumeContent?.workExperience || []).map((w, idx) => <li key={idx}>{w}</li>)}
          </ul>
        </div>
        <div>
          <h3>Education</h3>
          <ul>
            {(resumeContent?.education || []).map((e, idx) => <li key={idx}>{e}</li>)}
          </ul>
        </div>
      </div>
      <div className="grid">
        <div>
          <h3>Projects</h3>
          <ul>
            {(resumeContent?.projects || []).map((p, idx) => <li key={idx}>{p}</li>)}
          </ul>
        </div>
        <div>
          <h3>Certifications</h3>
          <ul>
            {(resumeContent?.certifications || []).map((c, idx) => <li key={idx}>{c}</li>)}
          </ul>
        </div>
      </div>
      <div>
        <h3>Technical Skills</h3>
        <div>
          {(skills?.technical || []).map((s, idx) => <span className="badge" key={idx}>{s}</span>)}
        </div>
        <h3>Soft Skills</h3>
        <div>
          {(skills?.soft || []).map((s, idx) => <span className="badge" key={idx}>{s}</span>)}
        </div>
      </div>
    </div>
  );
}
