import express from 'express';
import { analyzeGithubUser } from '../controllers/analyze.controller.js';
const router= express.Router();

router.post('/:username', analyzeGithubUser);

// router.put('/:username', reAnalyzeGithubUser); -->Future imporvement


export default router;
