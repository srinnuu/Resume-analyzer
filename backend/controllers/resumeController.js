import dotenv from 'dotenv';
import pdfParse from 'pdf-parse';
import { pool, ensureSchema } from '../db.js';
import axios from 'axios';

dotenv.config();

function basicExtract(text) {
  // Extremely simple heuristics as fallback when no LLM key is provided.
  const get = (regex, d='') => (text.match(regex) || [,''])[1] || d;

  const email = get(/([\w._%+-]+@[\w.-]+\.[A-Za-z]{2,})/);
  const phone = get(/(\+?\d[\d\s-]{8,}\d)/);
  const linkedin = get(/(https?:\/\/\S*linkedin\.com\S*)/i);
  const nameLine = text.split('\n').map(s=>s.trim()).filter(Boolean)[0] || '';
  const name = nameLine.replace(/\d|\W+/g,' ').trim().split(' ').slice(0,3).join(' ') || 'Unknown';

  // Naive sections
  const skillsMatch = text.match(/skills?\s*[:\-]?([\s\S]{0,400})/i);
  const skillsBlock = skillsMatch ? skillsMatch[1] : '';
  const techSkills = Array.from(new Set(skillsBlock.split(/,|\n|•|\|/).map(s=>s.trim()).filter(s=>s && s.length<40))).slice(0,20);

  const summary = text.slice(0, 500).replace(/\s+/g, ' ').trim();

  return {
    personalDetails: { name, email, phone, linkedin },
    resumeContent: {
      summary,
      workExperience: [],
      education: [],
      projects: [],
      certifications: []
    },
    skills: { technical: techSkills, soft: [] },
    aiFeedback: {
      rating: 6,
      improvements: [
        "Add quantified achievements in your work experience.",
        "Include a concise skills section grouped by category.",
        "Link to a portfolio or GitHub if available."
      ],
      suggestedSkills: ["React", "Node.js", "SQL", "Docker"]
    }
  };
}

async function geminiExtract(text) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  if (!apiKey) return basicExtract(text);

  const prompt = `You are an expert resume parser. From the resume text, extract a JSON object with keys:
personalDetails { name, email, phone, linkedin },
resumeContent { summary, workExperience[], education[], projects[], certifications[] },
skills { technical[], soft[] },
aiFeedback { rating (1-10), improvements[], suggestedSkills[] }.
Ensure valid JSON only, no markdown. Resume text:\n\n${text}`;

  try {
    // Google Generative Language API JSON content request
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const body = {
      contents: [{ parts: [{ text: prompt }]}],
      generationConfig: { temperature: 0.2 }
    };
    const { data } = await axios.post(url, body, { headers: { 'Content-Type': 'application/json' } });

    // Dig out text
    const cand = data?.candidates?.[0];
    const part = cand?.content?.parts?.[0]?.text || cand?.content?.parts?.[0]?.text;
    const raw = part || '';
    // Try parse JSON from the response
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    // fallback if not JSON
    return basicExtract(text);
  } catch (err) {
    console.error('Gemini error:', err?.response?.data || err.message);
    return basicExtract(text);
  }
}

export async function analyzeResume(req, res) {
  try {
    await ensureSchema();
    if (!req.file) return res.status(400).json({ error: 'No file uploaded. Please upload a PDF file under 10MB.' });
    if (req.file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Invalid file type. Only PDF is allowed.' });
    }

    const data = await pdfParse(req.file.buffer);
    const text = data.text || '';

    const analysis = await geminiExtract(text);

    const { name, email, phone, linkedin } = analysis.personalDetails || {};
    const result = await pool.query(
      'INSERT INTO resumes (name, email, phone, linkedin, file_name, analysis) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [name || null, email || null, phone || null, linkedin || null, req.file.originalname, analysis]
    );

    res.json({ message: 'Analysis complete', record: result.rows[0] });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to analyze resume' });
  }
}

export async function listResumes(_req, res) {
  try {
    await ensureSchema();
    const { rows } = await pool.query('SELECT id, name, email, file_name, created_at FROM resumes ORDER BY created_at DESC');
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to list resumes' });
  }
}

export async function getResume(req, res) {
  try {
    const id = req.params.id;
    const { rows } = await pool.query('SELECT * FROM resumes WHERE id=$1', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
}
