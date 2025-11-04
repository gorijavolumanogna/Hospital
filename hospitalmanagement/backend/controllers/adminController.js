import bcrypt from 'bcrypt';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import BookedTest from '../models/BookedTest.js';
import Test from '../models/Test.js';

// USERS
export const getAllUsers = async (req, res) => {
  const users = await User.findAll();
  res.json(users);
};

export const getUserById = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  user ? res.json(user) : res.status(404).json({ error: 'User not found' });
};

export const createUser = async (req, res) => {
  const { name, email, password, age } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, age });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create user', details: err.message });
  }
};

export const updateUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (user) {
    const { name, email, password, age } = req.body;

    let updatedFields = { name, email, age };
    if (password && password.trim() !== '') {
      updatedFields.password = await bcrypt.hash(password, 10);
    }

    await user.update(updatedFields);
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
};

export const deleteUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (user) {
    await user.destroy();
    res.json({ message: 'User deleted' });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
};

// DOCTORS
export const getAllDoctors = async (req, res) => {
  const doctors = await Doctor.findAll();
  res.json(doctors);
};

export const createDoctor = async (req, res) => {
  const { name, email, password, specialization } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const doctor = await Doctor.create({ name, email, password: hashedPassword, specialization });
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create doctor', details: err.message });
  }
};

export const updateDoctor = async (req, res) => {
  const doctor = await Doctor.findByPk(req.params.id);
  if (doctor) {
    const { name, email, password, specialization } = req.body;

    let updatedFields = { name, email, specialization };
    if (password && password.trim() !== '') {
      updatedFields.password = await bcrypt.hash(password, 10);
    }

    await doctor.update(updatedFields);
    res.json(doctor);
  } else {
    res.status(404).json({ error: 'Doctor not found' });
  }
};

export const deleteDoctor = async (req, res) => {
  const doctor = await Doctor.findByPk(req.params.id);
  if (doctor) {
    await doctor.destroy();
    res.json({ message: 'Doctor deleted' });
  } else {
    res.status(404).json({ error: 'Doctor not found' });
  }
};

// BOOKED TESTS
export const getAllBookedTests = async (req, res) => {
  try {
    console.log("Fetching booked tests...");
    const bookedTests = await BookedTest.findAll({
      include: [
        { model: User, attributes: ['name', 'email'] },
        { model: Test, attributes: ['name', 'description', 'price'] }
      ]
    });
    console.log("Fetched booked tests:", bookedTests);
    res.status(200).json(bookedTests);
  } catch (error) {
    console.error('Error fetching booked tests:', error.message);
    res.status(500).json({ message: 'Failed to fetch booked tests', error: error.message });
  }
};
