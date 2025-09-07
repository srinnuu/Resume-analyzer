import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import resumeRouter from './routes/resume.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'Resume Analyzer API' });
});

app.use('/api', resumeRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
