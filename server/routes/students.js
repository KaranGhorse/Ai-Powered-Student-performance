import express from 'express';
import { addStudent, getStudents, getStudentById, deleteStudent } from '../controllers/studentController.js';

const router = express.Router();

router.post('/', addStudent);
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.delete('/:id', deleteStudent);

export default router;
