import express from 'express';
import { getAllRepos, getSingleRepo } from '../controllers/repository.controller.js';
const router= express.Router();




router.get('/:username/repos', getAllRepos);

router.get('/:username/repos/:reponame', getSingleRepo);

export default router;

