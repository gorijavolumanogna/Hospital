import User from './User.js';
import Doctor from './Doctor.js';
import Appointment from './Appointment.js';

// Define associations after all models are defined
User.hasMany(Appointment, { foreignKey: 'userId' });
Appointment.belongsTo(User, { foreignKey: 'userId', as: 'User' });

Doctor.hasMany(Appointment, { foreignKey: 'doctorId' });
Appointment.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'Doctor' });

