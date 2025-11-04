import express from 'express';
import {
  getAllUsers, getUserById, createUser, updateUser, deleteUser,
  getAllDoctors, createDoctor, updateDoctor, deleteDoctor,
  getAllBookedTests // 👈 add this here
} from '../controllers/adminController.js';

const router = express.Router();

// Users
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Doctors
router.get('/doctors', getAllDoctors);
router.post('/doctors', createDoctor);
router.put('/doctors/:id', updateDoctor);
router.delete('/doctors/:id', deleteDoctor);


//booked tests
// routes/adminRoutes.js
router.get('/booked-tests', getAllBookedTests);

export default router;
