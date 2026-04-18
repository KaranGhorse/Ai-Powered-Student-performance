import express from 'express';
import { 
  addMarks, 
  addAttendance, 
  addAssignment, 
  getPerformance, 
  predictPerformance 
} from '../controllers/performanceController.js';

const router = express.Router();

router.post('/marks', addMarks);
router.post('/attendance', addAttendance);
router.post('/assignment', addAssignment);
router.get('/:studentId', getPerformance);
router.post('/:studentId/predict', predictPerformance);

export default router;
