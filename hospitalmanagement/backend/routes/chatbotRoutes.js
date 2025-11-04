import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  const { message } = req.body;
  const lowerMsg = message.toLowerCase();

  let reply = "Sorry, I didn't understand. Can you rephrase?";

  if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
    reply = "Hi there! How can I help you today?";
  } else if (lowerMsg.includes('services')) {
    reply = "We offer health checkups, diagnostics, and specialist consultations.";
  } else if (lowerMsg.includes('appointment')) {
    reply = "You can book an appointment through our online form or by calling us.";
  } else if (lowerMsg.includes('contact')) {
    reply = "You can reach us at +123456789 or email support@yourhospital.com";
  }

  res.json({ reply });
});

export default router;
