import express from 'express';
import { deleteSingleUser, getAllUsers, getSingleUser } from '../controllers/user.controller.js';
const router= express.Router();



router.get('/', getAllUsers);

router.get('/:username', getSingleUser);

router.delete('/:username', deleteSingleUser);



export default router;

