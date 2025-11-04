import express from 'express';
import { bookTests } from '../controllers/bookingController.js'; // ✅ import your controller

const router = express.Router();

router.get('/tests', (req, res) => {
  res.json([
    { id: 1, name: 'Blood Test', price: 500 },
    { id: 2, name: 'X-Ray', price: 1000 },
    { id: 3, name: 'MRI Scan', price: 2500 },
    { id: 4, name: 'CT Scan', price: 2200 },
    { id: 5, name: 'ECG', price: 300 },
    { id: 6, name: 'Ultrasound', price: 800 },
    { id: 7, name: 'Thyroid Profile', price: 400 },
    { id: 8, name: 'Vitamin D Test', price: 700 },
    { id: 9, name: 'Liver Function Test (LFT)', price: 1000 },
    { id: 10, name: 'Kidney Function Test (KFT)', price: 950 },
    { id: 11, name: 'CBC (Complete Blood Count)', price: 350 },
    { id: 12, name: 'COVID-19 RTPCR', price: 600 },
    { id: 13, name: 'HbA1c (Diabetes)', price: 500 },
    { id: 14, name: 'Blood Sugar (Fasting)', price: 150 },
    { id: 15, name: 'Urine Routine Test', price: 200 },
    { id: 16, name: 'Fever Test', price: 1 },
  ]);
});

// ✅ USE the actual controller here!
router.post('/book-test', bookTests);

export default router;
