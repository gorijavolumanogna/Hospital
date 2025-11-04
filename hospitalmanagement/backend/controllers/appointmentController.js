// controllers/appointmentController.js
import Appointment from '../models/Appointment.js';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';

// Helper: Find appointment by ID
const findAppointmentById = async (appointmentId) => {
  const appointment = await Appointment.findByPk(appointmentId);
  if (!appointment) {
    throw new Error('Appointment not found');
  }
  return appointment;
};

// ✅ User: Create Appointment (default status = pending)
export const createAppointment = async (req, res) => {
  const { userId, doctorId, reason } = req.body;

  try {
    const doctor = await Doctor.findByPk(doctorId);
    const user = await User.findByPk(userId);

    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const appointment = await Appointment.create({
      userId,
      doctorId,
      reason,
      status: 'pending',
    });

    res.status(201).json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
};

// ✅ User: View all their appointments
export const getAppointmentsForUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const appointments = await Appointment.findAll({
      where: { userId },
      include: [
        {
          model: Doctor,
          as: 'Doctor',
          attributes: ['id', 'name', 'specialization'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch appointments for user' });
  }
};

// ✅ Doctor: View appointments assigned to them (from params)
export const getAppointmentsForDoctor = async (req, res) => {
  const { doctorId } = req.params;

  try {
    const appointments = await Appointment.findAll({
      where: { doctorId },
      include: [
        {
          model: User,
          as: 'User',
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

// ✅ Doctor: View their own appointments (from auth token)
export const getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const appointments = await Appointment.findAll({
      where: { doctorId },
      include: [{ model: User, as: 'User', attributes: ['id', 'name', 'email'] }],
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ error: "Failed to fetch doctor's appointments" });
  }
};

// ✅ Doctor: Accept / Reject / Book appointment
export const updateAppointmentStatus = async (req, res) => {
  const { appointmentId } = req.params;
  const { status, date, time } = req.body;

  const normalizedStatus = status ? status.toLowerCase() : null;

  if (!['accepted', 'rejected', 'booked'].includes(normalizedStatus)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  try {
    const appointment = await findAppointmentById(appointmentId);

    if (['accepted', 'rejected', 'booked'].includes(appointment.status?.toLowerCase())) {
      return res.status(400).json({ error: 'This appointment has already been processed' });
    }

    appointment.status = normalizedStatus;

    if (['accepted', 'booked'].includes(normalizedStatus)) {
      if (!date || !time) {
        return res.status(400).json({ error: 'Date and time are required for accepted appointments' });
      }
      appointment.date = date;
      appointment.time = time;
    }

    await appointment.save();
    res.status(200).json({ message: `Appointment status updated to ${normalizedStatus}`, appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update appointment status' });
  }
};

// ✅ Doctor: Set date/time after accepting
export const setAppointmentSchedule = async (req, res) => {
  const { appointmentId } = req.params;
  const { date, time } = req.body;

  try {
    const appointment = await findAppointmentById(appointmentId);

    if (appointment.status?.toLowerCase() !== 'accepted') {
      return res.status(400).json({ error: 'Only accepted appointments can be scheduled' });
    }

    if (!date || !time) {
      return res.status(400).json({ error: 'Date and time are required to schedule the appointment' });
    }

    appointment.date = date;
    appointment.time = time;

    await appointment.save();
    res.status(200).json({ message: 'Appointment scheduled successfully', appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to schedule appointment' });
  }
};

// ✅ Public: Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll({
      attributes: ['id', 'name', 'specialization'],
    });
    res.status(200).json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch doctors' });
  }
};
