import express from 'express';
import multer from 'multer';
import { analyzeResume, listResumes, getResume } from '../controllers/resumeController.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.post('/analyze', upload.single('file'), analyzeResume);
router.get('/resumes', listResumes);
router.get('/resumes/:id', getResume);

export default router;
