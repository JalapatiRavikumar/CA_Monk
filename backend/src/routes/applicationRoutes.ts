import express from 'express';
import { applyForJob, getJobApplications, getMyApplications, updateApplicationStatus } from '../controllers/applicationController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, applyForJob);
router.get('/job/:jobId', protect, getJobApplications);
router.get('/my', protect, getMyApplications);
router.put('/:id/status', protect, updateApplicationStatus);

export default router;
