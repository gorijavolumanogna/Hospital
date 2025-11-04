import express from 'express';
import cors from 'cors';
import sequelize from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import testRoutes from './routes/testRoutes.js';
import chatbotRoutes from './routes/chatbotRoutes.js';  // ✅ Chatbot route
import './models/associations.js';  // Import associations
import BookedTest from './models/BookedTest.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('API is working!');
});

// Mount all routes
app.use('/api', authRoutes);
app.use('/api', appointmentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', testRoutes);
app.use('/api/chat', chatbotRoutes);  // ✅ Activate chatbot endpoint

// Sync DB and start server
sequelize.sync({ force: false })
  .then(() => {
    console.log('✅ Database synced successfully');
    app.listen(5000, () => {
      console.log('🚀 Server running at http://localhost:5000');
    });
  })
  .catch((err) => console.error('❌ Error syncing DB:', err));
