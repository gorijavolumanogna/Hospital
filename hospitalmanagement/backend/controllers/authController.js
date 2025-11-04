import bcrypt from 'bcrypt';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Admin from '../models/Admin.js';

// ------------------- Registration Controllers -------------------

const registerUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword, age });
    res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const registerDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newDoctor = await Doctor.create({ name, email, password: hashedPassword, specialization });
    res.status(201).json({ message: 'Doctor registered successfully', doctor: newDoctor });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const registerAdmin = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = await Admin.create({ name, email, password: hashedPassword, department });
    res.status(201).json({ message: 'Admin registered successfully', admin: newAdmin });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ------------------- Login Controllers -------------------

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(404).json({ error: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({
      message: `Hello ${user.name}`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: 'user',
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ where: { email } });

    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

    const match = await bcrypt.compare(password, doctor.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({
      message: `Hello Dr. ${doctor.name}`,
      user: {
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        role: 'doctor',
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ where: { email } });

    if (!admin) return res.status(404).json({ error: 'Admin not found' });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({
      message: `Hello Admin ${admin.name}`,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin',
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------- Export -------------------

export default {
  registerUser,
  registerDoctor,
  registerAdmin,
  loginUser,
  loginDoctor,
  loginAdmin,
};
