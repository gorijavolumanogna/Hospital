import express from 'express';
import {
  createAppointment,
  getDoctors,
  getAppointmentsForDoctor,
  updateAppointmentStatus,
  setAppointmentSchedule,
} from '../controllers/appointmentController.js';

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

// ✅ Get all available doctors for users to choose from
router.get('/doctors', getDoctors);

// ✅ Book an appointment (status = pending by default)
router.post('/appointments', createAppointment);

/*
|--------------------------------------------------------------------------
| Doctor Routes
|--------------------------------------------------------------------------
*/

// ✅ Get all appointments assigned to a specific doctor (by ID)
router.get('/doctor/:doctorId', getAppointmentsForDoctor);

// ✅ Accept or reject appointment (status: accepted/rejected, optional date/time)
router.put('/appointments/:appointmentId/status', updateAppointmentStatus);

// ✅ Schedule accepted appointment (set date and time)
router.put('/appointments/:appointmentId/schedule', setAppointmentSchedule);

export default router;
